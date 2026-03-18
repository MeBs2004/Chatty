import React from "react";

export default function FeaturesPage() {
  const features = [
    ["Realtime messaging", "Instant send/receive with Socket.io."],
    ["Typing indicators", "Live typing state per conversation."],
    ["Read receipts", "Mark messages read and show seen state."],
    ["Reactions", "Emoji reactions with counts and toggling."],
    ["Edit & delete", "Update your messages or delete them safely."],
    ["Search-ready", "Server supports querying messages by text."],
    ["Secure auth", "JWT + bcrypt + protected routes."],
    ["Modern UI", "Dark/light mode and responsive layout."],
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Features</h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Everything you need to demonstrate a production-style chat product — with
        clean architecture and polished UX.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, desc]) => (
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

