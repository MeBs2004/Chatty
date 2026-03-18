import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useSocket } from "../../context/SocketContext.jsx";
import { Avatar } from "../../components/Avatar.jsx";
import { Button } from "../../components/Button.jsx";
import { cn } from "../../utils/cn";
import * as chatsService from "../../services/chats";
import * as usersService from "../../services/users";
import * as messagesService from "../../services/messages";
import { usePrefs } from "../../context/PrefsContext.jsx";
import toast from "react-hot-toast";
import * as uploadsService from "../../services/uploads";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

function resolveUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${API_BASE_URL}${url}`;
}

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function ReactionRow({ reactions, onReact }) {
  const entries = reactions ? Object.entries(reactions).filter(([, v]) => v?.length) : [];
  if (!entries.length) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1">
      {entries.map(([emoji, users]) => (
        <button
          key={emoji}
          onClick={() => onReact(emoji)}
          className="px-2 py-1 text-xs rounded-full border border-slate-700/60 bg-slate-950/30 hover:bg-slate-900/50"
        >
          {emoji} <span className="text-slate-400">{users.length}</span>
        </button>
      ))}
    </div>
  );
}

function Bubble({ mine, children, meta, reactions, onReact, actions }) {
  return (
    <div className={cn("flex group", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "relative max-w-[75%] rounded-2xl px-4 py-2 border",
          mine
            ? "bg-brand-600/20 border-brand-600/30 text-slate-50"
            : "bg-slate-900/50 border-slate-800 text-slate-100"
        )}
      >
        {actions ? (
          <div
            className={cn(
              "absolute -top-3 flex gap-1 opacity-0 group-hover:opacity-100 transition",
              mine ? "right-2" : "left-2"
            )}
          >
            {actions}
          </div>
        ) : null}
        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">
          {children}
        </div>
        <ReactionRow reactions={reactions} onReact={onReact} />
        {meta ? <div className="mt-1 text-[11px] text-slate-400">{meta}</div> : null}
      </div>
    </div>
  );
}

export default function ChatPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const socket = useSocket();
  const { user } = useAuth();
  const { sound, notifications } = usePrefs();

  const [loading, setLoading] = React.useState(true);
  const [chats, setChats] = React.useState([]);
  const [users, setUsers] = React.useState([]);
  const [messages, setMessages] = React.useState([]);
  const [activeChat, setActiveChat] = React.useState(null);
  const [composer, setComposer] = React.useState("");
  const [typingMap, setTypingMap] = React.useState({});
  const [editingId, setEditingId] = React.useState(null);
  const [editingText, setEditingText] = React.useState("");
  const [pendingAttachments, setPendingAttachments] = React.useState([]);
  const fileInputRef = React.useRef(null);

  const [searchQ, setSearchQ] = React.useState("");
  const [searching, setSearching] = React.useState(false);

  const [groupOpen, setGroupOpen] = React.useState(false);
  const [groupName, setGroupName] = React.useState("");
  const [groupMembers, setGroupMembers] = React.useState([]);

  const activeChatId = chatId || null;

  const refreshSidebar = React.useCallback(async () => {
    const [{ chats }, { users }] = await Promise.all([
      chatsService.listChats(),
      usersService.listUsers(),
    ]);
    setChats(chats);
    setUsers(users);
  }, []);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        await refreshSidebar();
      } finally {
        setLoading(false);
      }
    })();
  }, [refreshSidebar]);

  React.useEffect(() => {
    if (!activeChatId) {
      setActiveChat(null);
      setMessages([]);
      setSearchQ("");
      return;
    }

    const chat = chats.find((c) => c._id === activeChatId);
    setActiveChat(chat || null);

    (async () => {
      try {
        const { messages } = await messagesService.getMessages(activeChatId, { limit: 100 });
        setMessages(messages);
        await messagesService.markRead(activeChatId);
        socket?.emit("chat:join", { chatId: activeChatId });
        socket?.emit("message:read", { chatId: activeChatId });
      } catch {
        // ignore
      }
    })();

    return () => {
      socket?.emit("chat:leave", { chatId: activeChatId });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChatId, chats, socket]);

  React.useEffect(() => {
    if (!activeChatId) return;
    let t = null;
    setSearching(true);
    t = window.setTimeout(async () => {
      try {
        if (searchQ.trim()) {
          const { messages } = await messagesService.searchMessages(activeChatId, {
            q: searchQ.trim(),
            limit: 200,
          });
          setMessages(messages);
        } else {
          const { messages } = await messagesService.getMessages(activeChatId, { limit: 100 });
          setMessages(messages);
        }
      } catch {
        // ignore
      } finally {
        setSearching(false);
      }
    }, 250);
    return () => window.clearTimeout(t);
  }, [activeChatId, searchQ]);

  React.useEffect(() => {
    if (!socket) return;

    function onNewMessage(payload) {
      if (payload?.chatId !== activeChatId) {
        refreshSidebar().catch(() => {});
        toast("New message", { icon: "💬" });
        if (notifications && "Notification" in window && Notification.permission === "granted") {
          // best-effort notification (no PII)
          new Notification("Chatty", { body: "You received a new message." });
        }
        if (sound) {
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sine";
            o.frequency.value = 880;
            g.gain.value = 0.02;
            o.connect(g);
            g.connect(ctx.destination);
            o.start();
            o.stop(ctx.currentTime + 0.06);
          } catch {
            // ignore
          }
        }
        return;
      }
      setMessages((prev) => [...prev, payload.message]);
      messagesService.markRead(activeChatId).catch(() => {});
      socket.emit("message:read", { chatId: activeChatId });
      refreshSidebar().catch(() => {});
    }

    function onTypingUpdate({ chatId: cId, userId, typing }) {
      if (!cId || cId !== activeChatId) return;
      if (userId === user?.id) return;
      setTypingMap((prev) => ({ ...prev, [userId]: Boolean(typing) }));
    }

    function onRead({ chatId: cId, userId }) {
      if (!cId || cId !== activeChatId) return;
      setMessages((prev) =>
        prev.map((m) => {
          const rb = Array.isArray(m.readBy) ? m.readBy : [];
          return rb.includes(userId) ? m : { ...m, readBy: [...rb, userId] };
        })
      );
    }

    socket.on("message:new", onNewMessage);
    socket.on("typing:update", onTypingUpdate);
    socket.on("message:read", onRead);

    return () => {
      socket.off("message:new", onNewMessage);
      socket.off("typing:update", onTypingUpdate);
      socket.off("message:read", onRead);
    };
  }, [socket, activeChatId, refreshSidebar, user?.id, sound, notifications]);

  const typingUsers = React.useMemo(() => {
    const ids = Object.entries(typingMap)
      .filter(([, v]) => v)
      .map(([k]) => k);
    return ids
      .map((id) => users.find((u) => u.id === id)?.name || "Someone")
      .slice(0, 2);
  }, [typingMap, users]);

  async function startPrivateChat(otherUserId) {
    const { chat } = await chatsService.createChat({
      chatType: "private",
      participantIds: [otherUserId],
    });
    await refreshSidebar();
    navigate(`/app/chat/${chat._id}`);
  }

  async function onSend() {
    const text = composer.trim();
    if ((!text && pendingAttachments.length === 0) || !activeChatId) return;
    setComposer("");
    setEditingId(null);
    setEditingText("");
    const attachments = pendingAttachments;
    setPendingAttachments([]);

    // Optimistic insert
    const optimistic = {
      _id: `tmp-${Date.now()}`,
      chatId: activeChatId,
      sender: { _id: user.id, name: user.name, avatar: user.avatar },
      message: text,
      attachments,
      createdAt: new Date().toISOString(),
      readBy: [user.id],
    };
    setMessages((prev) => [...prev, optimistic]);

    try {
      if (socket) {
        socket.emit("message:send", { chatId: activeChatId, message: text, attachments });
      } else {
        await messagesService.sendMessage({ chatId: activeChatId, message: text, attachments });
      }
    } catch {
      // ignore; optimistic message stays for demo purposes
    } finally {
      refreshSidebar().catch(() => {});
    }
  }

  function onTyping(e) {
    setComposer(e.target.value);
    if (!activeChatId || !socket) return;
    socket.emit("typing:start", { chatId: activeChatId });
    window.clearTimeout(window.__chattyTypingTimer);
    window.__chattyTypingTimer = window.setTimeout(() => {
      socket.emit("typing:stop", { chatId: activeChatId });
    }, 700);
  }

  const headerTitle = React.useMemo(() => {
    if (!activeChat) return "Chats";
    if (activeChat.chatType === "group") return activeChat.name || "Group";
    const otherId = activeChat.participants?.map(String).find((id) => id !== user?.id);
    const other = users.find((u) => u.id === otherId);
    return other?.name || "Private chat";
  }, [activeChat, users, user?.id]);

  async function onReactMessage(messageId, emoji) {
    try {
      const { message } = await messagesService.reactToMessage(messageId, { emoji });
      setMessages((prev) => prev.map((m) => (m._id === messageId ? message : m)));
    } catch {
      // ignore
    }
  }

  async function onEditCommit(messageId) {
    const text = editingText.trim();
    if (!text) return;
    try {
      const { message } = await messagesService.editMessage(messageId, { message: text });
      setMessages((prev) => prev.map((m) => (m._id === messageId ? message : m)));
      setEditingId(null);
      setEditingText("");
    } catch {
      // ignore
    }
  }

  async function onDelete(messageId) {
    try {
      const { message } = await messagesService.deleteMessage(messageId);
      setMessages((prev) => prev.map((m) => (m._id === messageId ? message : m)));
    } catch {
      // ignore
    }
  }

  async function onPickFiles(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    e.target.value = "";

    for (const f of files) {
      toast.loading(`Uploading ${f.name}…`, { id: `up:${f.name}:${f.size}` });
      try {
        const { attachment } = await uploadsService.uploadFile(f);
        setPendingAttachments((prev) => [...prev, attachment]);
        toast.success("Uploaded", { id: `up:${f.name}:${f.size}` });
      } catch (err) {
        const msg = err?.response?.data?.message || "Upload failed";
        toast.error(msg, { id: `up:${f.name}:${f.size}` });
      }
    }
  }

  async function createGroup() {
    const name = groupName.trim() || "New group";
    if (groupMembers.length < 2) {
      toast.error("Select at least 2 members");
      return;
    }
    try {
      const { chat } = await chatsService.createChat({
        chatType: "group",
        participantIds: groupMembers,
        name,
      });
      setGroupOpen(false);
      setGroupName("");
      setGroupMembers([]);
      await refreshSidebar();
      navigate(`/app/chat/${chat._id}`);
      toast.success("Group created");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create group");
    }
  }

  return (
    <div className="h-full grid grid-cols-[360px_1fr]">
      <section className="border-r border-slate-800 bg-slate-950/20 min-w-0">
        <div className="p-4 border-b border-slate-800">
          <div className="text-sm font-semibold">Conversations</div>
          <div className="text-xs text-slate-500 mt-1">
            Start a chat by selecting a user
          </div>
        </div>

        <div className="p-3 space-y-2 overflow-auto h-[calc(100vh-88px)]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-medium text-slate-300">People</div>
              <button
                onClick={() => setGroupOpen(true)}
                className="text-xs px-2 py-1 rounded-lg border border-slate-800 bg-slate-950/30 hover:bg-slate-900/50 text-slate-200"
              >
                New group
              </button>
            </div>
            <div className="space-y-1">
              {users
                .filter((u) => u.id !== user?.id)
                .slice(0, 8)
                .map((u) => (
                  <button
                    key={u.id}
                    onClick={() => startPrivateChat(u.id)}
                    className="w-full flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-900/60 transition text-left"
                  >
                    <Avatar src={u.avatar} name={u.name} size={34} />
                    <div className="min-w-0">
                      <div className="text-sm text-slate-100 truncate">{u.name}</div>
                      <div className="text-xs text-slate-500 truncate">
                        {u.status === "online" ? "Online" : "Offline"}
                      </div>
                    </div>
                    <div
                      className={cn(
                        "ml-auto h-2.5 w-2.5 rounded-full",
                        u.status === "online" ? "bg-emerald-400" : "bg-slate-600"
                      )}
                    />
                  </button>
                ))}
              {users.length === 0 ? (
                <div className="text-xs text-slate-500">No users yet.</div>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-3">
            <div className="text-xs font-medium text-slate-300 mb-2">Chats</div>
            <div className="space-y-1">
              {chats.map((c) => (
                <Link
                  key={c._id}
                  to={`/app/chat/${c._id}`}
                  className={cn(
                    "block rounded-xl px-3 py-2 border transition",
                    c._id === activeChatId
                      ? "bg-slate-900 border-slate-800"
                      : "bg-slate-950/10 border-transparent hover:bg-slate-900/60 hover:border-slate-800/60"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm text-slate-100 truncate">
                      {c.chatType === "group" ? c.name || "Group" : "Private chat"}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {c.lastMessageAt ? formatTime(c.lastMessageAt) : ""}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 truncate">
                    {c.chatType === "group" ? "Group conversation" : "1:1 conversation"}
                  </div>
                </Link>
              ))}
              {loading ? <div className="text-xs text-slate-500">Loading…</div> : null}
              {!loading && chats.length === 0 ? (
                <div className="text-xs text-slate-500">No chats yet.</div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="min-w-0 bg-slate-950">
        <div className="h-full grid grid-rows-[72px_1fr_88px]">
          <header className="border-b border-slate-800 px-5 flex items-center justify-between">
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{headerTitle}</div>
              <div className="text-xs text-slate-500 mt-1">
                {typingUsers.length ? `${typingUsers.join(", ")} typing…` : " "
                }
              </div>
            </div>
            <div className="flex items-center gap-2">
              {activeChatId ? (
                <input
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  placeholder="Search messages…"
                  className="hidden md:block h-9 w-56 rounded-xl bg-slate-900/40 border border-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/30"
                />
              ) : null}
              <Button variant="secondary" size="sm" onClick={() => refreshSidebar()}>
                Refresh
              </Button>
            </div>
          </header>

          <div className="overflow-auto px-5 py-5 space-y-3">
            {!activeChatId ? (
              <div className="h-full grid place-items-center">
                <div className="max-w-md text-center">
                  <div className="text-lg font-semibold">Select a conversation</div>
                  <div className="text-sm text-slate-400 mt-2">
                    Start a private chat from the People list, or choose an existing chat.
                  </div>
                </div>
              </div>
            ) : (
              messages.map((m) => {
                const senderId = m.sender?._id || m.sender;
                const mine = String(senderId) === String(user?.id);
                const name = m.sender?.name;
                const time = m.createdAt ? formatTime(m.createdAt) : "";
                const seen =
                  mine && Array.isArray(m.readBy) && m.readBy.length > 1 ? " · seen" : "";
                const meta = `${mine ? "" : name ? `${name} · ` : ""}${time}${
                  m.editedAt ? " · edited" : ""
                }${seen}`;

                const actions = activeChatId ? (
                  <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950/80 px-1 py-1">
                    {["👍", "❤️", "😂"].map((e) => (
                      <button
                        key={e}
                        onClick={() => onReactMessage(m._id, e)}
                        className="h-7 w-7 grid place-items-center rounded-lg hover:bg-slate-900 text-xs"
                        title="React"
                      >
                        {e}
                      </button>
                    ))}
                    {mine && !String(m._id).startsWith("tmp-") && !m.deletedAt ? (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(m._id);
                            setEditingText(m.message || "");
                          }}
                          className="h-7 px-2 rounded-lg hover:bg-slate-900 text-xs text-slate-200"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(m._id)}
                          className="h-7 px-2 rounded-lg hover:bg-slate-900 text-xs text-rose-200"
                        >
                          Delete
                        </button>
                      </>
                    ) : null}
                  </div>
                ) : null;

                return (
                  <Bubble
                    key={m._id}
                    mine={mine}
                    meta={meta}
                    reactions={m.reactions}
                    onReact={(emoji) => onReactMessage(m._id, emoji)}
                    actions={actions}
                  >
                    {editingId === m._id ? (
                      <div className="space-y-2">
                        <textarea
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          className="w-full min-h-[44px] max-h-[120px] resize-none rounded-xl bg-slate-950/30 border border-slate-800 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-brand-500/30"
                        />
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              setEditingId(null);
                              setEditingText("");
                            }}
                          >
                            Cancel
                          </Button>
                          <Button size="sm" onClick={() => onEditCommit(m._id)}>
                            Save
                          </Button>
                        </div>
                      </div>
                    ) : m.deletedAt ? (
                      <span className="text-slate-400 italic">Message deleted</span>
                    ) : (
                      <div className="space-y-2">
                        {m.message ? <div>{m.message}</div> : null}
                        {Array.isArray(m.attachments) && m.attachments.length ? (
                          <div className="grid gap-2">
                            {m.attachments.map((a) => {
                              const href = resolveUrl(a.url);
                              const isImg = (a.type || "").startsWith("image/");
                              return (
                                <a
                                  key={a.url}
                                  href={href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="block"
                                >
                                  {isImg ? (
                                    <img
                                      src={href}
                                      alt={a.name || "attachment"}
                                      className="max-h-56 rounded-2xl border border-slate-800 object-cover"
                                      loading="lazy"
                                    />
                                  ) : (
                                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 px-3 py-2 text-xs text-slate-200 hover:bg-slate-900/40">
                                      {a.name || "Download file"}
                                    </div>
                                  )}
                                </a>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    )}
                  </Bubble>
                );
              })
            )}
          </div>

          <footer className="border-t border-slate-800 px-5 py-4">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                {pendingAttachments.length ? (
                  <div className="mb-2 flex flex-wrap gap-2">
                    {pendingAttachments.map((a) => (
                      <div
                        key={a.url}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/30 px-3 py-1 text-xs text-slate-200"
                      >
                        <span className="truncate max-w-[220px]">{a.name || "Attachment"}</span>
                        <button
                          onClick={() =>
                            setPendingAttachments((prev) => prev.filter((x) => x.url !== a.url))
                          }
                          className="text-slate-400 hover:text-slate-200"
                          aria-label="Remove attachment"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
                <textarea
                  value={composer}
                  onChange={onTyping}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      onSend();
                    }
                  }}
                  placeholder={activeChatId ? "Write a message…" : "Select a chat to start messaging"}
                  disabled={!activeChatId}
                  className="w-full min-h-[48px] max-h-[120px] resize-none rounded-2xl bg-slate-900/40 border border-slate-800 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/30 disabled:opacity-60"
                />
                <div className="mt-2 text-[11px] text-slate-500">
                  Enter to send • Shift+Enter for newline
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={onPickFiles}
                />
                <Button
                  variant="secondary"
                  size="lg"
                  disabled={!activeChatId}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Attach
                </Button>
                <Button
                  size="lg"
                  disabled={!activeChatId || (!composer.trim() && pendingAttachments.length === 0)}
                  onClick={onSend}
                >
                  Send
                </Button>
              </div>
            </div>
          </footer>
        </div>
      </section>

      {groupOpen ? (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center px-6">
          <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">Create group</div>
                <div className="text-sm text-slate-500 mt-1">
                  Choose members and a name
                </div>
              </div>
              <button
                onClick={() => setGroupOpen(false)}
                className="h-10 w-10 rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Group name (optional)"
                className="w-full h-11 rounded-2xl bg-slate-900/40 border border-slate-800 px-4 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/30"
              />

              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-3 max-h-64 overflow-auto">
                <div className="text-xs text-slate-500 mb-2">Members</div>
                <div className="space-y-1">
                  {users
                    .filter((u) => u.id !== user?.id)
                    .map((u) => {
                      const checked = groupMembers.includes(u.id);
                      return (
                        <button
                          key={u.id}
                          onClick={() =>
                            setGroupMembers((prev) =>
                              prev.includes(u.id) ? prev.filter((x) => x !== u.id) : [...prev, u.id]
                            )
                          }
                          className={cn(
                            "w-full flex items-center gap-3 rounded-xl px-2 py-2 text-left transition",
                            checked ? "bg-slate-900/60" : "hover:bg-slate-900/40"
                          )}
                        >
                          <div
                            className={cn(
                              "h-5 w-5 rounded border",
                              checked
                                ? "bg-brand-600/40 border-brand-600/50"
                                : "bg-slate-950/30 border-slate-700"
                            )}
                          />
                          <Avatar src={u.avatar} name={u.name} size={30} />
                          <div className="text-sm text-slate-100">{u.name}</div>
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={() => setGroupOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createGroup}>Create</Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

