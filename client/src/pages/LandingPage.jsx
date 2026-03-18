import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function LandingPage() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-brand-600 grid place-items-center shadow-lg shadow-brand-600/20">
              <span className="font-bold">C</span>
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">Chatty</div>
              <div className="text-xs text-slate-400 -mt-0.5">Real-time messaging</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={toggle}>
              {theme === "dark" ? "Light" : "Dark"}
            </Button>
            <Link to="/login">
              <Button variant="secondary">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button>Get started</Button>
            </Link>
          </div>
        </header>

        <main className="mt-14 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              A polished, production-style chat app for your portfolio.
            </h1>
            <p className="mt-5 text-slate-400 text-lg">
              Auth, real-time messaging, typing indicators, read receipts, and a
              modern SaaS UI inspired by the best.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg">Create account</Button>
              </Link>
              <Link to="/app">
                <Button size="lg" variant="secondary">
                  Open dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Real-time", "Socket.io live updates"],
                ["Secure auth", "JWT + bcrypt"],
                ["Scalable", "Clean API architecture"],
                ["Modern UI", "Responsive + dark mode"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/30 p-4"
                >
                  <div className="font-medium">{title}</div>
                  <div className="text-slate-400 text-xs mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-brand-600/15 blur-3xl rounded-full" />
            <div className="relative rounded-3xl border border-slate-800 bg-slate-900/40 overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                <div className="text-sm font-medium">Preview</div>
                <div className="text-xs text-slate-400">Chat dashboard</div>
              </div>
              <div className="p-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                  <div className="text-xs text-slate-400">Today</div>
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-3">
                      <div className="h-9 w-9 rounded-xl bg-slate-800" />
                      <div className="flex-1">
                        <div className="h-3 w-28 bg-slate-800 rounded" />
                        <div className="mt-2 h-10 w-full bg-slate-900/70 rounded-xl border border-slate-800" />
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="w-3/5 h-10 bg-brand-600/20 border border-brand-600/30 rounded-xl" />
                    </div>
                    <div className="flex gap-3">
                      <div className="h-9 w-9 rounded-xl bg-slate-800" />
                      <div className="flex-1">
                        <div className="h-10 w-4/5 bg-slate-900/70 rounded-xl border border-slate-800" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-12 rounded-2xl border border-slate-800 bg-slate-950/20" />
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-16 pb-8 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            Built with MERN + Socket.io • Designed as a portfolio-grade SaaS UI.
          </div>
          <div>© {new Date().getFullYear()} Bharat Sharma. All rights reserved.</div>
        </footer>
      </div>
    </div>
  );
}

