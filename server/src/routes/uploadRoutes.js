import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { requireAuth } from "../middlewares/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, "../../uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    const safeBase = path
      .basename(file.originalname)
      .replace(/[^\w.\-]+/g, "_")
      .slice(0, 120);
    const ext = path.extname(safeBase);
    const name = safeBase.replace(ext, "");
    cb(null, `${Date.now()}_${Math.random().toString(16).slice(2)}_${name}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

router.post(
  "/",
  requireAuth,
  upload.single("file"),
  asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "No file uploaded");
    const fileUrl = `/uploads/${req.file.filename}`;
    res.status(201).json({
      attachment: {
        url: fileUrl,
        type: req.file.mimetype,
        name: req.file.originalname,
        size: req.file.size,
      },
    });
  })
);

export default router;

