import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/Button.jsx";
import BrandMark from "../../components/marketing/BrandMark.jsx";
import Section from "../../components/marketing/Section.jsx";

export default function HomePage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl">
        <Section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/30">
        <div className="absolute -inset-24 bg-gradient-to-br from-brand-600/20 via-cyan-400/10 to-transparent blur-3xl" />
        <div className="relative p-8 md:p-12 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/30 px-3 py-1 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live, secure, production-style demo
            </div>

            <h1 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Conversations that feel instant. Interfaces that feel premium.
            </h1>

            <blockquote className="mt-5 text-slate-300/90 text-lg leading-relaxed border-l-2 border-brand-600/50 pl-4">
              “Great products don’t just work — they communicate trust.”
            </blockquote>

            

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg">Start free</Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="secondary">
                  Explore features
                </Button>
              </Link>
              <Link to="/app">
                <Button size="lg" variant="ghost">
                  Open dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Realtime", "Typing, receipts, instant delivery"],
                ["Secure", "JWT auth + bcrypt hashing"],
                ["Modern UI", "Responsive, dark/light, smooth feel"],
                ["Scalable", "Modular controllers/routes/models"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/20 p-4"
                >
                  <div className="font-medium">{title}</div>
                  <div className="text-slate-400 text-xs mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 bg-brand-600/15 blur-3xl rounded-full" />
            <div className="relative rounded-3xl border border-slate-800 bg-slate-950/30 overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BrandMark size={34} />
                  <div>
                    <div className="text-sm font-semibold">Chatty</div>
                    <div className="text-xs text-slate-500 -mt-0.5">Dashboard preview</div>
                  </div>
                </div>
                <div className="text-xs text-slate-500">Online</div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-[1fr_1.4fr] gap-4">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-4">
                    <div className="text-xs text-slate-500">Conversations</div>
                    <div className="mt-3 space-y-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="h-10 rounded-xl border border-slate-800 bg-slate-950/20"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-4">
                    <div className="text-xs text-slate-500">Live messages</div>
                    <div className="mt-3 space-y-2">
                      <div className="h-10 w-4/5 rounded-xl bg-slate-950/30 border border-slate-800" />
                      <div className="h-10 w-3/5 ml-auto rounded-xl bg-brand-600/15 border border-brand-600/25" />
                      <div className="h-10 w-2/3 rounded-xl bg-slate-950/30 border border-slate-800" />
                      <div className="h-12 rounded-2xl bg-slate-950/20 border border-slate-800 mt-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          ["Mobile-ready UI", "Responsive layout with a premium feel."],
          ["Real-time core", "Sockets for messages and presence signals."],
          ["Built to extend", "Reactions, edits, delete, search-ready."],
        ].map(([title, desc]) => (
          <div
            key={title}
            className="rounded-3xl border border-slate-800 bg-slate-900/20 p-6"
          >
            <div className="text-slate-100 font-semibold">{title}</div>
            <div className="mt-2 text-sm text-slate-400">{desc}</div>
          </div>
        ))}
      </Section>

      <Section className="mt-12 rounded-3xl border border-slate-800 bg-slate-900/20 p-8 md:p-10">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Built like a real startup codebase.
            </h2>
            <p className="mt-3 text-slate-400">
              Clear separation of concerns: controllers, routes, models, middleware,
              and a real-time socket layer. Easy to extend with uploads, groups, and
              notifications.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/pricing">
                <Button variant="secondary">View pricing</Button>
              </Link>
              <Link to="/support">
                <Button variant="ghost">Contact support</Button>
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/30 p-6">
            <div className="text-xs text-slate-500">Highlights</div>
            <div className="mt-4 grid gap-3">
              {[
                "JWT auth + bcrypt hashing",
                "Realtime: messages, typing, read receipts",
                "Message edit/delete + reactions",
                "Dark/light mode + responsive dashboard",
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3 text-sm text-slate-200"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      </div>
    </div>
  );
}

