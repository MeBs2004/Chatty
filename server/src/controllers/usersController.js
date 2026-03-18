import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";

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

export async function listUsers(req, res) {
  const users = await User.find({})
    .select("name email avatar status lastSeen")
    .sort({ name: 1 })
    .lean();

  res.json({ users: users.map((u) => safeUser(u)) });
}

export async function getUserById(req, res) {
  const { id } = req.params;
  const user = await User.findById(id).select("name email avatar status lastSeen").lean();
  if (!user) throw new ApiError(404, "User not found");
  res.json({ user: safeUser(user) });
}

