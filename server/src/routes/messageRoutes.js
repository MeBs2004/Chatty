import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  deleteMessage,
  editMessage,
  getMessagesByChat,
  markRead,
  reactToMessage,
  sendMessage,
} from "../controllers/messagesController.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/", requireAuth, asyncHandler(sendMessage));
router.get("/:chatId", requireAuth, asyncHandler(getMessagesByChat));
router.post("/:chatId/read", requireAuth, asyncHandler(markRead));
router.patch("/by-id/:id", requireAuth, asyncHandler(editMessage));
router.delete("/by-id/:id", requireAuth, asyncHandler(deleteMessage));
router.post("/by-id/:id/reactions", requireAuth, asyncHandler(reactToMessage));

export default router;

