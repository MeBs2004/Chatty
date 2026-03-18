import { ApiError } from "../utils/ApiError.js";

export function errorHandler(err, req, res, next) {
  const status = err?.status || 500;

  const payload = {
    message: err?.message || "Internal server error",
  };

  if (err instanceof ApiError && err.details) payload.details = err.details;
  if (process.env.NODE_ENV !== "production" && err?.stack) payload.stack = err.stack;

  res.status(status).json(payload);
}

