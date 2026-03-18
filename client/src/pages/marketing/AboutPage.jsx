import React from "react";

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Chatty is a full-stack, real-time chat platform built as a polished SaaS-style
        portfolio project — focused on clean architecture, security, and UX.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {[
          ["Architecture", "Modular controllers, routes, models, and middleware."],
          ["Security", "bcrypt password hashing and JWT-based protected APIs."],
          ["Realtime", "Socket.io events for messages, typing, and receipts."],
        ].map(([title, desc]) => (
          <div
            key={title}
            className="rounded-3xl border border-slate-800 bg-slate-900/20 p-6"
          >
            <div className="font-semibold">{title}</div>
            <div className="mt-2 text-sm text-slate-400">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

