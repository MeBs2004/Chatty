import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createChat, listMyChats } from "../controllers/chatsController.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/", requireAuth, asyncHandler(createChat));
router.get("/", requireAuth, asyncHandler(listMyChats));

export default router;

