import React from "react";
import supportImg from "../../assets/illustration-support.svg";

export default function SupportPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Support</h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Need help or want to collaborate? Reach out and I’ll respond quickly.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/20 p-6">
          <div className="font-semibold">Contact</div>
          <div className="mt-2 text-sm text-slate-400">
            Email is the fastest way to reach me.
          </div>
          <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/20 p-4">
            <div className="text-xs text-slate-500">Email</div>
            <a
              className="mt-1 block text-slate-200 hover:underline"
              href="mailto:bharatsharma3399@gmail.com"
            >
              bharatsharma3399@gmail.com
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/20 p-6">
          <div className="font-semibold">FAQ shortcuts</div>
          <div className="mt-2 text-sm text-slate-400">
            Common questions about the demo.
          </div>
          <div className="mt-5 space-y-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/20 p-4">
              Auth uses JWT + bcrypt, with protected API routes.
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/20 p-4">
              Realtime messaging uses Socket.io with token-based handshake.
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/20 p-4">
              Pricing tiers are demo UI only (no payments).
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/20 overflow-hidden">
        <img
          src={supportImg}
          alt="Support illustration"
          className="w-full h-[260px] object-cover opacity-90"
          loading="lazy"
        />
      </div>
    </div>
  );
}

