import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

// Core middleware
const configuredOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(
  cors({
    origin(origin, cb) {
      // Allow non-browser tools (curl, server-to-server)
      if (!origin) return cb(null, true);

      // In dev, allow any localhost port to avoid CORS breakage when ports shift
      if (process.env.NODE_ENV !== "production") {
        try {
          const u = new URL(origin);
          if (u.hostname === "localhost" || u.hostname === "127.0.0.1") {
            return cb(null, true);
          }
        } catch {
          // fall through
        }
      }

      return cb(null, origin === configuredOrigin);
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Static uploads
app.use("/uploads", express.static("uploads"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "chatty-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(errorHandler);

// Kick off DB connection
connectDB().catch((err) => {
  console.error("Failed to connect to MongoDB on startup:", err);
});

export default app;

