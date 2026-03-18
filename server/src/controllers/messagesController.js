import { Message } from "../models/Message.js";
import { Chat } from "../models/Chat.js";
import { ApiError } from "../utils/ApiError.js";

async function requireChatAccess(chatId, userId) {
  const chat = await Chat.findById(chatId).lean();
  if (!chat) throw new ApiError(404, "Chat not found");
  if (!chat.participants.map(String).includes(String(userId))) {
    throw new ApiError(403, "Forbidden");
  }
  return chat;
}

export async function sendMessage(req, res) {
  const { chatId, message, attachments } = req.body || {};
  if (!chatId) throw new ApiError(400, "chatId is required");

  await requireChatAccess(chatId, req.user.id);

  const msg = await Message.create({
    chatId,
    sender: req.user.id,
    message: (message || "").toString(),
    attachments: Array.isArray(attachments) ? attachments : [],
    readBy: [req.user.id],
  });

  await Chat.findByIdAndUpdate(chatId, { lastMessageAt: new Date() });

  const hydrated = await Message.findById(msg._id).populate("sender", "name avatar").lean();
  res.status(201).json({ message: hydrated });
}

export async function getMessagesByChat(req, res) {
  const { chatId } = req.params;
  const limit = Math.min(Number(req.query.limit || 50), 200);
  const q = (req.query.q || "").toString().trim();

  await requireChatAccess(chatId, req.user.id);

  const filter = { chatId };
  if (q) filter.message = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

  const messages = await Message.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate("sender", "name avatar")
    .lean();

  res.json({ messages: messages.reverse() });
}

export async function markRead(req, res) {
  const { chatId } = req.params;
  const me = req.user.id;

  await requireChatAccess(chatId, me);

  await Message.updateMany(
    { chatId, readBy: { $ne: me } },
    { $addToSet: { readBy: me } }
  );

  res.json({ ok: true });
}

export async function editMessage(req, res) {
  const { id } = req.params;
  const { message } = req.body || {};
  const text = (message || "").toString().trim();
  if (!text) throw new ApiError(400, "message is required");

  const msg = await Message.findById(id).lean();
  if (!msg) throw new ApiError(404, "Message not found");
  await requireChatAccess(msg.chatId, req.user.id);
  if (String(msg.sender) !== String(req.user.id)) throw new ApiError(403, "Forbidden");
  if (msg.deletedAt) throw new ApiError(400, "Message is deleted");

  const updated = await Message.findByIdAndUpdate(
    id,
    { message: text, editedAt: new Date() },
    { new: true }
  )
    .populate("sender", "name avatar")
    .lean();

  res.json({ message: updated });
}

export async function deleteMessage(req, res) {
  const { id } = req.params;
  const msg = await Message.findById(id).lean();
  if (!msg) throw new ApiError(404, "Message not found");
  await requireChatAccess(msg.chatId, req.user.id);
  if (String(msg.sender) !== String(req.user.id)) throw new ApiError(403, "Forbidden");

  const updated = await Message.findByIdAndUpdate(
    id,
    { deletedAt: new Date(), message: "" },
    { new: true }
  )
    .populate("sender", "name avatar")
    .lean();

  res.json({ message: updated });
}

export async function reactToMessage(req, res) {
  const { id } = req.params;
  const { emoji } = req.body || {};
  const e = (emoji || "").toString().trim();
  if (!e) throw new ApiError(400, "emoji is required");

  const msg = await Message.findById(id).lean();
  if (!msg) throw new ApiError(404, "Message not found");
  await requireChatAccess(msg.chatId, req.user.id);

  const path = `reactions.${e}`;

  // Toggle reaction
  const already = await Message.exists({ _id: id, [path]: req.user.id });

  const update = already
    ? { $pull: { [path]: req.user.id } }
    : { $addToSet: { [path]: req.user.id } };

  const updated = await Message.findByIdAndUpdate(id, update, { new: true })
    .populate("sender", "name avatar")
    .lean();

  res.json({ message: updated });
}

