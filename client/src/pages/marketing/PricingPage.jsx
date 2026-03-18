import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/Button.jsx";

export default function PricingPage() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      note: "For personal demos",
      items: ["1 workspace", "Realtime messaging", "Basic support"],
      cta: "Get started",
      href: "/signup",
      variant: "secondary",
    },
    {
      name: "Growth",
      price: "$49",
      note: "For small teams",
      items: ["Unlimited chats", "Typing + receipts", "Reactions + edits"],
      cta: "Start trial",
      href: "/signup",
      variant: "primary",
      highlight: true,
    },
    {
      name: "Pro",
      price: "$99",
      note: "For growing orgs",
      items: ["Priority support", "Advanced controls", "SLA options"],
      cta: "Contact",
      href: "/support",
      variant: "secondary",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Pricing</h1>
      <p className="mt-2 text-slate-400 max-w-2xl">
        Portfolio-grade pricing page with SaaS-style tiers. (This is a demo —
        payments not implemented.)
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={[
              "rounded-3xl border bg-slate-900/20 p-6",
              t.highlight ? "border-brand-600/40 shadow-lg shadow-brand-600/10" : "border-slate-800",
            ].join(" ")}
          >
            <div className="flex items-baseline justify-between">
              <div className="text-lg font-semibold">{t.name}</div>
              <div className="text-3xl font-semibold tracking-tight">{t.price}</div>
            </div>
            <div className="mt-1 text-sm text-slate-500">{t.note}</div>

            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {t.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link to={t.href}>
                <Button className="w-full" variant={t.variant} size="lg">
                  {t.cta}
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

