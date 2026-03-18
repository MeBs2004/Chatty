import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    participants: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    chatType: { type: String, enum: ["private", "group"], required: true },
    name: { type: String, default: "" }, // for group
    avatar: { type: String, default: "" }, // for group
    lastMessageAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

chatSchema.index({ participants: 1 });
chatSchema.index({ lastMessageAt: -1 });

export const Chat = mongoose.model("Chat", chatSchema);

