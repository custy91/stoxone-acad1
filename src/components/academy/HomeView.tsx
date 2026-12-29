"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart2,
  Check,
  CheckCircle2,
  Compass,
  Dna,
  GraduationCap,
  Landmark,
  Newspaper,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

interface HomeViewProps {
  onGoStoxPulse: () => void;
  onGoStoxTalks: () => void;
  onGoStoxLearn: () => void;
  onGoStoxDna: () => void;
  onGoStoxAdvice: () => void;
  onGoStoxNews: () => void;
}

export function HomeView({
  onGoStoxPulse,
  onGoStoxTalks,
  onGoStoxLearn,
  onGoStoxDna,
  onGoStoxAdvice,
  onGoStoxNews,
}: HomeViewProps) {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const features = [
    {
      id: "stoxpulse",
      badge: "Live Institutional Flow",
      title: "StoxPulse — Order Block, Smart Money & Money Flow",
      desc: "Spot where institutional money is flowing before the crowd reacts. Track F&O Order Blocks, TradingView 5-minute VWAP/POC charts, and sector rotation across Today, 1W, and 1M.",
      bullets: [
        "Order Block & Smart Money tape across 200+ F&O stocks",
        "Interactive TradingView charts in IST with OB Hi/Lo & VWAP",
        "Sector Money Flow heatmap with Today, 1W & 1M rotation",
      ],
      cta: "Open StoxPulse",
      icon: <Activity className="size-5 text-emerald-600" />,
      accent: "from-emerald-50 to-teal-50/70 border-emerald-200",
      metricLabel: "F&O + 20 Sectors",
      metricVal: "Real-Time Flow",
      onOpen: onGoStoxPulse,
    },
    {
      id: "stoxdna",
      badge: "Fundamental Research Engine",
      title: "StoxDNA — Understanding a Company's Fundamentals",
      desc: "Go beyond stock tips. Instantly pull 5-year P&L, detailed Balance Sheets, Cash Flows, Valuation Ratios, Shareholding Patterns, Peer Comparison, and dated NSE/BSE filings for every listed company.",
      bullets: [
        "Covers all NSE Mainboard, BSE & SME listed companies",
        "Latest-first Live Google News & Official NSE/BSE Filings",
        "Automated Fundamental Health Score & Bull/Bear thesis",
      ],
      cta: "Search Any Stock in StoxDNA",
      icon: <Dna className="size-5 text-sky-600" />,
      accent: "from-sky-50 to-indigo-50/60 border-sky-200",
      metricLabel: "NSE + BSE + SME",
      metricVal: "5Y Financials",
      onOpen: onGoStoxDna,
    },
    {
      id: "stoxnews",
      badge: "Daily Market Intelligence",
      title: "StoxNews — Curated Indian Stock & Market News",
      desc: "Stay ahead before market open, during trading hours, and after the closing bell with clean, deduplicated Indian market news, Sector Impact Heatmaps, Market Wrapped, and Tomorrow's Radar.",
      bullets: [
        "Curated CNBC TV18, RBI, SEBI, Earnings & Corporate news",
        "Tomorrow's Market Radar aware of NSE holidays & weekends",
        "Shareable Today's Market Wrapped PNG summaries",
      ],
      cta: "Read StoxNews",
      icon: <Zap className="size-5 text-amber-600" />,
      accent: "from-amber-50 to-orange-50/60 border-amber-200",
      metricLabel: "IST Scheduled",
      metricVal: "Zero Clickbait",
      onOpen: onGoStoxNews,
    },
    {
      id: "stoxtalks",
      badge: "7 Indian Languages + IPO Hub",
      title: "StoxTalks — Stock Briefings & Performance Tracker",
      desc: "Read concise stock briefings in English, Hindi, Gujarati, Marathi, Tamil, Bengali, or Telugu — with a transparent Since-Published performance ledger and a dedicated Upcoming & Recent IPO Hub.",
      bullets: [
        "Full Since-Published return tracking for every featured stock",
        "Fresh Issue vs OFS breakdown & valuation checks for IPOs",
        "Datepicker & symbol search built for high-volume tracking",
      ],
      cta: "Explore StoxTalks",
      icon: <Newspaper className="size-5 text-violet-600" />,
      accent: "from-violet-50 to-purple-50/60 border-violet-200",
      metricLabel: "7 Languages",
      metricVal: "Tracked Returns",
      onOpen: onGoStoxTalks,
    },
    {
      id: "stoxlearn",
      badge: "Interactive Curriculum",
      title: "StoxLearn — Fundamental Stock Finder Academy",
      desc: "Master Indian equity research from absolute beginner to building your own multi-factor stock-selection system through 12 interactive modules, live calculators, and Duolingo-style labs.",
      bullets: [
        "12 structured modules covering Screener.in, DCF & Governance",
        "Interactive animated charts, ratio labs & module quizzes",
        "Built-in Fundamental Glossary & XP progress tracking",
      ],
      cta: "Start Learning Free",
      icon: <GraduationCap className="size-5 text-emerald-700" />,
      accent: "from-emerald-50 to-lime-50/60 border-emerald-200",
      metricLabel: "12 Modules",
      metricVal: "Hands-On Labs",
      onOpen: onGoStoxLearn,
    },
    {
      id: "stoxadvice",
      badge: "Upcoming · Early Access",
      title: "StoxAdvice — SEBI-Registered Research Advisory",
      desc: "High-conviction equity research reports, goal-aligned model portfolios, and transparent buy/hold/exit alerts backed by institutional-grade fundamental due diligence.",
      bullets: [
        "Initiating coverage reports with clear thesis invalidation",
        "Timestamped, transparent performance track record",
        "Priority early-access waitlist open now",
      ],
      cta: "Join Early Access",
      icon: <ShieldCheck className="size-5 text-slate-700" />,
      accent: "from-slate-50 to-zinc-100/70 border-slate-200",
      metricLabel: "SEBI Compliant",
      metricVal: "Launching Soon",
      onOpen: onGoStoxAdvice,
    },
  ];

  const plans = [
    {
      name: "Starter",
      tagline: "For beginners exploring the Indian market",
      monthly: 0,
      annual: 0,
      cta: "Start Free",
      popular: false,
      features: [
        "StoxLearn Foundations (Modules 1–3)",
        "StoxDNA basic stock & ratio lookup",
        "Daily StoxNews curated feed",
        "StoxTalks briefings & IPO Hub",
      ],
    },
    {
      name: "Pro Investor",
      tagline: "Everything serious retail investors need daily",
      monthly: 999,
      annual: 749,
      cta: "Get Pro Investor",
      popular: true,
      features: [
        "Full StoxDNA (5Y P&L, Balance Sheet, Cash Flow & Filings)",
        "Full StoxPulse (Order Block, Smart Money & 1W/1M Money Flow)",
        "Complete 12-Module StoxLearn Interactive Course",
        "Tomorrow's Market Radar + Personalized Watchlist Alerts",
        "StoxTalks in all 7 Indian languages",
      ],
    },
    {
      name: "Alpha Desk",
      tagline: "For active traders & high-conviction researchers",
      monthly: 2499,
      annual: 1899,
      cta: "Go Alpha Desk",
      popular: false,
      features: [
        "Everything in Pro Investor",
        "Live Broker API Feed (Upstox, Angel One, Zerodha, Dhan)",
        "Priority Early Access to StoxAdvice Research Calls",
        "Unlimited StoxNews Market Wrapped & Sector Exports",
        "1-on-1 Portfolio Framework Review Session",
      ],
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 py-8 sm:px-6 sm:py-12">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-xs sm:p-12">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[var(--brand)]">
            <Sparkles className="size-3.5" />
            Built for Indian Stock Market Investors &amp; Traders
          </span>
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[var(--fg-secondary)]">
            NSE · BSE · F&amp;O · SME
          </span>
        </div>

        <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-5xl sm:leading-[1.12]">
          Research Fundamentals, Track Smart Money &amp; Master Investing in One Place.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Stop juggling ten disconnected websites. StoxOne combines institutional{" "}
          <strong>Order Block &amp; Money Flow</strong>, deep{" "}
          <strong>5-year Fundamental Analysis</strong>,{" "}
          <strong>Curated Market News</strong>, and{" "}
          <strong>Interactive Courses</strong> so you can make confident decisions every trading day.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-95"
          >
            View Plans &amp; Start Free
            <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={onGoStoxPulse}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-6 py-3 text-sm font-bold text-[var(--fg)] hover:border-[var(--brand)]"
          >
            <Activity className="size-4 text-[var(--brand)]" />
            Launch StoxPulse Live
          </button>
          <button
            type="button"
            onClick={onGoStoxDna}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            <Dna className="size-4 text-[var(--brand)]" />
            Try StoxDNA
          </button>
        </div>

        {/* Social Proof Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
          {[
            { k: "5,000+", v: "NSE, BSE & SME Stocks" },
            { k: "200+ F&O", v: "Live Order Block & Flow" },
            { k: "12 Modules", v: "Interactive Stock Course" },
            { k: "7 Languages", v: "Multilingual Briefings" },
          ].map((s) => (
            <div key={s.v}>
              <div className="num text-xl font-extrabold text-[var(--fg)] sm:text-2xl">{s.k}</div>
              <div className="text-xs text-[var(--fg-muted)]">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ONE SECTION FOR EACH FEATURE */}
      <section className="flex flex-col gap-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            Complete Investing &amp; Trading Suite
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            Every Edge You Need, Seamlessly Connected
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {features.map((f, idx) => (
            <div
              key={f.id}
              className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xs md:grid-cols-[1.35fr_0.9fr] sm:p-8"
            >
              <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--brand)]">
                  {f.icon}
                  {f.badge}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[var(--fg)] sm:text-2xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">{f.desc}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {f.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs font-medium text-[var(--fg)] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={f.onOpen}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[var(--brand)]"
                >
                  {f.cta}
                  <ArrowRight className="size-3.5" />
                </button>
              </div>

              <div
                className={`flex h-full min-h-[190px] flex-col justify-between rounded-2xl border bg-gradient-to-br p-6 ${
                  f.accent
                } ${idx % 2 === 1 ? "md:order-1" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-2xs">
                    {f.metricLabel}
                  </span>
                  <TrendingUp className="size-5 text-slate-700" />
                </div>
                <div className="my-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Module Highlight
                  </div>
                  <div className="mt-1 text-2xl font-extrabold text-slate-900">{f.metricVal}</div>
                </div>
                <div className="flex items-center justify-between border-t border-black/10 pt-3 text-xs font-semibold text-slate-700">
                  <span>Ready to use inside StoxOne</span>
                  <button
                    type="button"
                    onClick={f.onOpen}
                    className="font-bold text-emerald-700 hover:underline"
                  >
                    Launch &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="flex flex-col gap-6 scroll-mt-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            Simple, Transparent Pricing
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            Invest in Your Edge — Pick the Plan That Fits You
          </h2>
          <p className="mt-2 text-sm text-[var(--fg-secondary)]">
            Start free with zero card required. Upgrade anytime as your portfolio grows.
          </p>

          {/* Billing Toggle */}
          <div className="mt-5 inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`rounded-full px-4 py-1.5 transition-colors ${
                billing === "annual"
                  ? "bg-[var(--brand)] text-white"
                  : "text-[var(--fg-secondary)]"
              }`}
            >
              Annual (Save 25%)
            </button>
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-4 py-1.5 transition-colors ${
                billing === "monthly"
                  ? "bg-[var(--brand)] text-white"
                  : "text-[var(--fg-secondary)]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {selectedPlan && (
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
            <span>
              You selected <strong>{selectedPlan}</strong>!{" "}
              {selectedPlan === "Starter"
                ? "All Starter tools are unlocked right now — jump into StoxLearn or StoxDNA."
                : "Early-bird pricing is reserved. Payments & member activation are rolling out shortly."}
            </span>
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              className="font-bold text-emerald-800 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((p) => {
            const price = billing === "annual" ? p.annual : p.monthly;
            return (
              <div
                key={p.name}
                className={`relative flex flex-col justify-between gap-6 rounded-3xl border p-6 sm:p-7 ${
                  p.popular
                    ? "border-2 border-[var(--brand)] bg-[var(--surface)] shadow-md"
                    : "border-[var(--border-strong)] bg-[var(--surface)]"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 right-6 rounded-full bg-[var(--brand)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most Popular · Best Value
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-bold text-[var(--fg)]">{p.name}</h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">{p.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="num text-4xl font-extrabold text-[var(--fg)]">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs font-medium text-[var(--fg-muted)]">
                      {price === 0 ? "forever" : "/ month"}
                    </span>
                  </div>
                  {billing === "annual" && price > 0 && (
                    <div className="mt-1 text-[11px] font-semibold text-emerald-700">
                      Billed annually (₹{(price * 12).toLocaleString("en-IN")}/yr)
                    </div>
                  )}

                  <ul className="mt-6 flex flex-col gap-2.5">
                    {p.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-[var(--fg-secondary)]"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (p.monthly === 0) onGoStoxLearn();
                    else setSelectedPlan(p.name);
                  }}
                  className={`w-full rounded-full py-3 text-xs font-bold transition-all ${
                    p.popular
                      ? "bg-[var(--brand)] text-white hover:brightness-95"
                      : "border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--fg)] hover:border-[var(--brand)]"
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
