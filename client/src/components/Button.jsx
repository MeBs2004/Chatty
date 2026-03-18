import React from "react";
import { cn } from "../utils/cn";

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus:ring-2 focus:ring-brand-500/50 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-600/15",
    secondary:
      "bg-[color:var(--panel)] text-[color:var(--fg)] hover:opacity-90 border border-[color:var(--border)] shadow-sm shadow-[color:var(--shadow)]",
    ghost:
      "bg-transparent hover:bg-[color:var(--panel2)] text-[color:var(--fg)] border border-transparent",
    danger: "bg-rose-600 text-white hover:bg-rose-500",
  };
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  };

  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

