import React from "react";
import logoUrl from "../../assets/chatty-logo.svg";
import { cn } from "../../utils/cn";

export default function BrandMark({ className, size = 40 }) {
  return (
    <img
      src={logoUrl}
      alt="Chatty logo"
      width={size}
      height={size}
      className={cn("rounded-2xl shadow-lg shadow-brand-600/20", className)}
    />
  );
}

