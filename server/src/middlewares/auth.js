import { ApiError } from "../utils/ApiError.js";
import { verifyAccessToken } from "../config/jwt.js";
import { User } from "../models/User.js";

function getTokenFromRequest(req) {
  const authHeader = req.headers.authorization || "";
  if (authHeader.startsWith("Bearer ")) return authHeader.slice("Bearer ".length);

  if (req.cookies?.accessToken) return req.cookies.accessToken;
  return null;
}

export async function requireAuth(req, res, next) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) throw new ApiError(401, "Unauthorized");

    const decoded = verifyAccessToken(token);
    const user = await User.findById(decoded.sub).lean();
    if (!user) throw new ApiError(401, "Unauthorized");

    req.user = { id: user._id.toString() };
    next();
  } catch (err) {
    next(err instanceof ApiError ? err : new ApiError(401, "Unauthorized"));
  }
}

