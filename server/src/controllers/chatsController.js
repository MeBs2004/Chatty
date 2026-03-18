import mongoose from "mongoose";
import { Chat } from "../models/Chat.js";
import { ApiError } from "../utils/ApiError.js";

export async function createChat(req, res) {
  const { participantIds, chatType, name, avatar } = req.body || {};
  if (!chatType || !["private", "group"].includes(chatType)) {
    throw new ApiError(400, "Invalid chatType");
  }

  const me = req.user.id;
  const participants = Array.isArray(participantIds) ? participantIds : [];

  const normalized = Array.from(new Set([me, ...participants].map(String)));
  if (chatType === "private" && normalized.length !== 2) {
    throw new ApiError(400, "Private chat requires exactly 2 participants");
  }

  // For private chats: reuse existing chat if present
  if (chatType === "private") {
    const [a, b] = normalized;
    const existing = await Chat.findOne({
      chatType: "private",
      participants: { $all: [a, b] },
      $expr: { $eq: [{ $size: "$participants" }, 2] },
    })
      .sort({ updatedAt: -1 })
      .lean();

    if (existing) return res.status(200).json({ chat: existing });
  }

  const chat = await Chat.create({
    chatType,
    participants: normalized.map((id) => new mongoose.Types.ObjectId(id)),
    name: chatType === "group" ? (name || "New group") : "",
    avatar: chatType === "group" ? (avatar || "") : "",
    lastMessageAt: null,
  });

  res.status(201).json({ chat });
}

export async function listMyChats(req, res) {
  const me = req.user.id;
  const chats = await Chat.find({ participants: me })
    .sort({ lastMessageAt: -1, updatedAt: -1 })
    .lean();

  res.json({ chats });
}

