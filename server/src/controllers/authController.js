import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { signAccessToken } from "../config/jwt.js";

function safeUser(userDoc) {
  return {
    id: userDoc._id.toString(),
    name: userDoc.name,
    email: userDoc.email,
    avatar: userDoc.avatar,
    status: userDoc.status,
    lastSeen: userDoc.lastSeen,
  };
}

function setAuthCookie(res, token) {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie("accessToken", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
}

export async function signup(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) throw new ApiError(400, "Missing required fields");
  if (password.length < 8) throw new ApiError(400, "Password must be at least 8 characters");

  const existing = await User.findOne({ email: email.toLowerCase().trim() }).lean();
  if (existing) throw new ApiError(409, "Email already in use");

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: hashed,
    status: "offline",
  });

  const token = signAccessToken({ sub: user._id.toString() });
  setAuthCookie(res, token);

  res.status(201).json({ user: safeUser(user), accessToken: token });
}

export async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) throw new ApiError(400, "Missing required fields");

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user) throw new ApiError(401, "Invalid credentials");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new ApiError(401, "Invalid credentials");

  const token = signAccessToken({ sub: user._id.toString() });
  setAuthCookie(res, token);

  res.json({ user: safeUser(user), accessToken: token });
}

export async function logout(req, res) {
  res.clearCookie("accessToken", { path: "/" });
  res.json({ ok: true });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id).lean();
  if (!user) throw new ApiError(404, "User not found");
  res.json({ user: safeUser(user) });
}

