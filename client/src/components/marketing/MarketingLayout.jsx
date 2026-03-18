import React from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "../Button.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import BrandMark from "./BrandMark.jsx";
import { cn } from "../../utils/cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

function TopLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "text-sm px-3 py-2 rounded-xl transition",
          isActive
            ? "bg-slate-900/60 text-slate-100 border border-slate-800"
            : "text-slate-300 hover:text-slate-100 hover:bg-slate-900/40"
        )
      }
    >
      {children}
    </NavLink>
  );
}

export default function MarketingLayout() {
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();
  const reduce = useReducedMotion();

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--fg)]">
      <div className="px-6 py-8">
        <header className="flex items-center justify-between gap-4 sticky top-0 z-30 backdrop-blur bg-[color:var(--bg)]/70 border-b border-[color:var(--border)] -mx-6 px-6 py-4">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <BrandMark size={42} />
            <div className="min-w-0">
              <div className="text-lg font-semibold tracking-tight leading-none">
                Chatty
              </div>
              <div className="text-xs text-[color:var(--muted)] mt-1">
                Real-time chat for modern teams
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <TopLink to="/">Home</TopLink>
            <TopLink to="/features">Features</TopLink>
            <TopLink to="/pricing">Pricing</TopLink>
            <TopLink to="/support">Support</TopLink>
            <TopLink to="/about">About</TopLink>
            <TopLink to="/faq">FAQ</TopLink>
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="md:hidden h-11 w-11 rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel2)] hover:opacity-90 transition grid place-items-center"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="text-lg">{mobileOpen ? "×" : "≡"}</span>
            </button>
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

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-10"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden fixed top-[76px] left-0 right-0 z-40 px-6"
            >
              <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] backdrop-blur p-3 shadow-2xl shadow-[color:var(--shadow)]">
                <div className="grid gap-1">
                  {[
                    ["Home", "/"],
                    ["Features", "/features"],
                    ["Pricing", "/pricing"],
                    ["Support", "/support"],
                    ["About", "/about"],
                    ["FAQ", "/faq"],
                  ].map(([label, href]) => (
                    <Link
                      key={href}
                      to={href}
                        className="rounded-2xl px-3 py-2 text-sm text-[color:var(--fg)] hover:bg-[color:var(--panel2)]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <footer className="mt-16 pb-8 border-t border-[color:var(--border)] pt-8 text-sm text-[color:var(--muted)]">
          <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3">
            <div>
              <div className="text-[color:var(--fg)] font-semibold">Chatty</div>
              <div className="mt-4 text-xs text-[color:var(--muted2)]">
                © {new Date().getFullYear()} Bharat Sharma. All rights reserved.
              </div>
            </div>

            <div>
              <div className="text-[color:var(--fg)] font-semibold">Quick links</div>
              <div className="mt-3 grid gap-2">
                {[
                  ["Home", "/"],
                  ["Features", "/features"],
                  ["Pricing", "/pricing"],
                  ["Support", "/support"],
                  ["Dashboard", "/app"],
                ].map(([label, href]) => (
                  <Link key={href} to={href} className="hover:text-slate-200">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[color:var(--fg)] font-semibold">Contact info</div>
              <div className="mt-3 space-y-2">
                <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel2)] p-4">
                  <div className="text-xs text-[color:var(--muted2)]">Email</div>
                  <a
                    className="mt-1 block text-[color:var(--fg)] hover:underline"
                    href="mailto:bharatsharma3399@gmail.com"
                  >
                    bharatsharma3399@gmail.com
                  </a>
                </div>
                <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel2)] p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-brand-600/20 border border-brand-600/30 grid place-items-center">
                    <span className="text-brand-200">★</span>
                  </div>
                  <div className="text-xs text-[color:var(--muted2)]">
                    Response time: typically within 24 hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

