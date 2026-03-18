import React from "react";
import { cn } from "../utils/cn";

function initials(name = "") {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("");
}

export function Avatar({ src, name, size = 36, className }) {
  const fallback = initials(name) || "U";
  return (
    <div
      className={cn(
        "shrink-0 rounded-xl bg-slate-800/60 border border-slate-700/60 overflow-hidden grid place-items-center text-slate-200 font-semibold",
        className
      )}
      style={{ width: size, height: size }}
      aria-label={name || "avatar"}
    >
      {src ? (
        <img src={src} alt={name || "avatar"} className="w-full h-full object-cover" />
      ) : (
        <span className="text-sm">{fallback}</span>
      )}
    </div>
  );
}

