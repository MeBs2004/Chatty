import { Server } from "socket.io";
import { verifyAccessToken } from "../config/jwt.js";
import { User } from "../models/User.js";
import { Chat } from "../models/Chat.js";
import { Message } from "../models/Message.js";

export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
      credentials: true,
    },
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Unauthorized"));
      const decoded = verifyAccessToken(token);
      socket.data.userId = decoded.sub;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.data.userId;

    await User.findByIdAndUpdate(userId, { status: "online", lastSeen: null });

    socket.on("chat:join", async ({ chatId }) => {
      if (!chatId) return;
      const chat = await Chat.findById(chatId).lean();
      if (!chat) return;
      if (!chat.participants.map(String).includes(String(userId))) return;
      socket.join(`chat:${chatId}`);
    });

    socket.on("chat:leave", ({ chatId }) => {
      if (!chatId) return;
      socket.leave(`chat:${chatId}`);
    });

    socket.on("typing:start", ({ chatId }) => {
      if (!chatId) return;
      socket.to(`chat:${chatId}`).emit("typing:update", { chatId, userId, typing: true });
    });

    socket.on("typing:stop", ({ chatId }) => {
      if (!chatId) return;
      socket.to(`chat:${chatId}`).emit("typing:update", { chatId, userId, typing: false });
    });

    socket.on("message:send", async ({ chatId, message, attachments }) => {
      if (!chatId) return;
      const chat = await Chat.findById(chatId).lean();
      if (!chat) return;
      if (!chat.participants.map(String).includes(String(userId))) return;

      const msg = await Message.create({
        chatId,
        sender: userId,
        message: (message || "").toString(),
        attachments: Array.isArray(attachments) ? attachments : [],
        readBy: [userId],
      });

      await Chat.findByIdAndUpdate(chatId, { lastMessageAt: new Date() });

      const hydrated = await Message.findById(msg._id).populate("sender", "name avatar").lean();
      io.to(`chat:${chatId}`).emit("message:new", { chatId, message: hydrated });
    });

    socket.on("message:read", async ({ chatId }) => {
      if (!chatId) return;
      await Message.updateMany(
        { chatId, readBy: { $ne: userId } },
        { $addToSet: { readBy: userId } }
      );
      socket.to(`chat:${chatId}`).emit("message:read", { chatId, userId });
    });

    socket.on("disconnect", async () => {
      await User.findByIdAndUpdate(userId, { status: "offline", lastSeen: new Date() });
    });
  });

  return io;
}

