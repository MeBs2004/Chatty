import React from "react";
import { cn } from "../utils/cn";

export const Input = React.forwardRef(function Input(
  { className, label, error, ...props },
  ref
) {
  return (
    <label className="block">
      {label ? (
        <div className="mb-2 text-sm font-medium text-[color:var(--fg)]">
          {label}
        </div>
      ) : null}
      <input
        ref={ref}
        className={cn(
          "w-full h-11 rounded-xl bg-[color:var(--panel2)] border border-[color:var(--border)] px-3 text-[color:var(--fg)] placeholder:text-[color:var(--muted2)] outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40",
          error ? "border-rose-500/60 focus:ring-rose-500/30" : "",
          className
        )}
        {...props}
      />
      {error ? <div className="mt-2 text-xs text-rose-300">{error}</div> : null}
    </label>
  );
});

