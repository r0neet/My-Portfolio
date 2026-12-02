"use client";
import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useInView } from "motion/react";
import { Moon, Sun } from "lucide-react";

// A faithful, scaled-down replica of the GuLLack landing page hero
// (FinTechapp/frontend/src/pages/base/Index.tsx), with its light/dark toggle.

const ACTIVITY_POOL = [
  { label: "Transfer to Maya", amount: "-₹1,200", tone: "neutral" },
  { label: "Wallet Top-Up", amount: "+₹5,000", tone: "in" },
  { label: "ATM Withdrawal", amount: "-₹600", tone: "out" },
  { label: "Savings Round-Up", amount: "+₹120", tone: "in" },
  { label: "Groceries", amount: "-₹840", tone: "out" },
] as const;

function useCountUp(to: number, start: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [to, start]);
  return v;
}

// Rupees with Indian digit grouping, e.g. ₹8,24,501.30
const money = (n: number, decimals = 0) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export default function GullackDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const live = useInView(ref, { margin: "0px 0px -100px 0px" });
  const [dark, setDark] = useState(true);
  const [activityStart, setActivityStart] = useState(0);

  const balance = useCountUp(824501.3, inView);
  const savings = useCountUp(240000, inView);

  // Rotate a new transaction into "Recent Activity" while on screen
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setActivityStart((i) => (i + 1) % ACTIVITY_POOL.length), 2600);
    return () => clearInterval(t);
  }, [live]);
  const activity = [0, 1, 2].map((k) => ACTIVITY_POOL[(activityStart + k) % ACTIVITY_POOL.length]);

  // Pick the light or dark class, mirroring the app's `dark:` variants
  const t = (light: string, darkCls: string) => (dark ? darkCls : light);

  const pill = (tone: string) =>
    tone === "in"
      ? "bg-emerald-500/90 text-white"
      : tone === "out"
        ? "bg-rose-500/90 text-white"
        : t("bg-gray-900/90 text-white", "bg-white/90 text-black");

  return (
    <div ref={ref} className="mb-12 rounded-3xl border border-white/10 bg-[#08090c] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400">Featured build</div>
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">GuLLack — FinTech App</h3>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest border border-white/15 rounded-full px-3 py-1 text-gray-400">
          Home page preview
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr]">
        {/* Mini browser */}
        <div className="p-4 md:p-6 bg-[#0b0d12]">
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#1a1b1f] border-b border-white/5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex-1 max-w-xs rounded-md bg-black/40 px-3 py-0.5 text-[10px] font-mono text-gray-400 truncate">
                localhost:5173
              </span>
            </div>

            <div className={`relative overflow-hidden transition-colors duration-500 ${t("bg-white text-gray-900", "bg-[#0a0a0a] text-white")}`}>
              {/* glow, as in the app */}
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className={`absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl ${t("bg-black/5", "bg-white/5")}`} />
                <div className={`absolute bottom-0 left-1/4 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl ${t("bg-indigo-500/10", "bg-indigo-500/15")}`} />
                <div className={`absolute -bottom-16 right-1/4 h-40 w-40 translate-x-1/2 rounded-full blur-3xl ${t("bg-fuchsia-500/10", "bg-fuchsia-500/15")}`} />
              </div>

              {/* App header */}
              <div className={`relative flex h-11 items-center justify-between px-4 text-xs ${t("shadow-[0_1px_0_0_rgba(17,24,39,0.06)]", "bg-[#0b0b0c]")}`}>
                <span className="text-sm font-semibold tracking-tight">GuLLack</span>
                <nav className={`hidden sm:flex gap-3 ${t("text-gray-600", "text-neutral-300")}`}>
                  {["Home", "Features", "Pricing", "Contact"].map((n) => <span key={n}>{n}</span>)}
                </nav>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDark((d) => !d)}
                    aria-label="Toggle the demo's dark mode"
                    className={`inline-flex items-center rounded-lg border px-2 py-1 transition ${t("border-black/10 shadow hover:bg-black/10", "border-white/10 bg-white/5 hover:bg-white/10")}`}
                  >
                    {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  </button>
                  <span className={`hidden sm:inline-flex rounded-xl px-3 py-1.5 font-medium ${t("bg-gray-900 text-white", "bg-white text-black")}`}>Get Started</span>
                </div>
              </div>

              {/* Hero */}
              <div className="relative px-4 pt-8 pb-6 md:px-8 text-center">
                <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${t("border-gray-200 bg-white text-gray-700 shadow-sm", "border-white/10 bg-white/5 text-white/80")}`}>
                  Banking • Wallets • Analytics
                </span>
                <h4 className="mt-4 text-2xl md:text-4xl font-extrabold leading-tight tracking-tight">
                  Manage your{" "}
                  <span className={`underline decoration-4 underline-offset-[6px] ${t("decoration-black/20", "decoration-white/20")}`}>Money</span>{" "}
                  like a PRO.
                </h4>
                <p className={`mx-auto mt-3 max-w-md text-xs md:text-sm ${t("text-gray-600", "text-white/60")}`}>
                  One modern dashboard for funding wallets, transfers, savings, deposits/withdrawals, and real-time expense tracking.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px] font-semibold">
                  <span className={`rounded-xl px-4 py-2 shadow-lg ${t("bg-gray-900 text-white", "bg-white text-black")}`}>Get Started — It&apos;s Free</span>
                  <span className={`rounded-xl border px-4 py-2 ${t("border-gray-300 bg-white", "border-white/10")}`}>Explore Features</span>
                </div>

                {/* Dashboard preview cards */}
                <div className={`mt-7 rounded-2xl border p-2.5 text-left shadow-2xl ${t("border-gray-200 bg-white", "border-white/10 bg-white/5")}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className={`rounded-xl border p-3 ${t("border-gray-200 bg-gray-50", "border-white/10 bg-black/40")}`}>
                      <p className={`text-[11px] ${t("text-gray-600", "text-white/60")}`}>Total Balance</p>
                      <p className="mt-1 text-lg md:text-xl font-semibold tabular-nums">{money(balance, 2)}</p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] text-emerald-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> +3.1% this month
                      </p>
                    </div>
                    <div className={`rounded-xl border p-3 ${t("border-gray-200 bg-gray-50", "border-white/10 bg-black/40")}`}>
                      <p className={`text-[11px] ${t("text-gray-600", "text-white/60")}`}>Savings Vault</p>
                      <p className="mt-1 text-lg md:text-xl font-semibold tabular-nums">{money(savings)}</p>
                      <div className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${t("bg-gray-200", "bg-white/10")}`}>
                        <motion.div
                          className={`h-full rounded-full ${t("bg-gray-900", "bg-white")}`}
                          initial={{ width: 0 }}
                          animate={{ width: inView ? "66.6%" : 0 }}
                          transition={{ duration: 1.4, ease: "easeOut" }}
                        />
                      </div>
                      <p className={`mt-1.5 text-[10px] ${t("text-gray-600", "text-white/60")}`}>Goal: ₹3,60,000</p>
                    </div>
                    <div className={`rounded-xl border p-3 ${t("border-gray-200 bg-gray-50", "border-white/10 bg-black/40")}`}>
                      <p className={`text-[11px] ${t("text-gray-600", "text-white/60")}`}>Recent Activity</p>
                      <ul className="mt-1.5 space-y-1.5 text-[11px]">
                        <AnimatePresence initial={false} mode="popLayout">
                          {activity.map((a) => (
                            <motion.li
                              key={a.label}
                              layout
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.35 }}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className={`truncate ${t("text-gray-700", "text-white/80")}`}>{a.label}</span>
                              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] ${pill(a.tone)}`}>{a.amount}</span>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[10px] font-mono text-gray-500">Try the ☀/☾ toggle — the app ships light and dark themes.</p>
        </div>

        {/* Details */}
        <div className="border-t lg:border-t-0 lg:border-l border-white/5 p-6 flex flex-col gap-5">
          <p className="text-sm text-gray-400 leading-relaxed">
            A full-stack fintech platform for wallets, transfers, savings goals and transaction history &mdash;
            a Django REST Framework API behind a React + TypeScript frontend.
          </p>
          <ul className="space-y-3 text-sm text-gray-300">
            {[
              ["Auth", "JWT login & signup, with refresh tokens in httpOnly cookies"],
              ["Security", "Token blacklisting on logout, protected routes"],
              ["Modules", "Wallet, transfers, savings goals, KYC, beneficiaries"],
              ["UI", "Vite + Tailwind, light/dark themes, Framer Motion"],
            ].map(([k, v]) => (
              <li key={k} className="grid grid-cols-[72px_1fr] gap-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 pt-0.5">{k}</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2">
            {["Django REST", "JWT", "React", "TypeScript", "Vite", "Tailwind"].map((tag) => (
              <span key={tag} className="text-[10px] font-mono uppercase tracking-widest text-gray-300 border border-white/15 rounded-full px-2.5 py-1">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
