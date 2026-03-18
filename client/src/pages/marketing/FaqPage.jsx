import React from "react";
import { motion, AnimatePresence } from "framer-motion";

function Item({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/20 p-6">
      <button
        className="w-full flex items-center justify-between gap-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div className="font-semibold">{q}</div>
        <div className="text-slate-400 text-xl">{open ? "–" : "+"}</div>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 text-sm text-slate-400">{a}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">FAQ</h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Quick answers about this demo SaaS chat project.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Item
          q="Is this a real product?"
          a="This is a portfolio-quality demo designed to look and feel like a real SaaS product."
        />
        <Item
          q="How does realtime work?"
          a="Socket.io powers live messaging, typing indicators, and read receipts."
        />
        <Item
          q="How is authentication handled?"
          a="Passwords are hashed with bcrypt. JWT tokens protect API routes and authenticate sockets."
        />
        <Item
          q="Can I extend it?"
          a="Yes. Add group chat creation UI, file/image upload, notifications, and richer presence."
        />
      </div>
    </div>
  );
}

