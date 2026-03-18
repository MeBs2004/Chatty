import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getUserById, listUsers } from "../controllers/usersController.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.get("/", requireAuth, asyncHandler(listUsers));
router.get("/:id", requireAuth, asyncHandler(getUserById));

export default router;

