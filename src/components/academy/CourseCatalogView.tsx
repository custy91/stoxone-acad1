"use client";

import { ArrowRight, Award, BookOpen, CheckCircle2, Clock, Dna, Newspaper, Sparkles } from "lucide-react";
import { flattenModuleCards, MODULES } from "@/lib/academy/curriculum";
import { computeLevel, useProgress } from "@/lib/academy/storage";

interface CourseCatalogItem {
  id: string;
  title: string;
  audience: string;
  blurb: string;
  live?: boolean;
  accent: string;
  badge: string;
  art: "fundamental" | "tomorrow" | "technical" | "swing" | "intraday" | "options" | "screener" | "multibagger" | "ipo" | "psychology";
}

const COURSES: CourseCatalogItem[] = [
  {
    id: "fundamental-stock-finder",
    title: "Fundamental Stock Finder",
    audience: "Long-term investors & researchers",
    blurb: "12 interactive modules covering NSE/BSE basics, financial statements, ratios, Screener.in, governance, valuation & portfolio sizing.",
    live: true,
    accent: "from-emerald-500/15 via-emerald-50 to-teal-50",
    badge: "12 Modules · Interactive",
    art: "fundamental",
  },
  {
    id: "stocks-for-tomorrow",
    title: "How to Find Stocks for Tomorrow",
    audience: "Active retail traders",
    blurb: "End-of-day scanning, volume breakouts, relative strength and next-day watchlist preparation.",
    accent: "from-sky-500/15 via-sky-50 to-cyan-50",
    badge: "EOD Scanning",
    art: "tomorrow",
  },
  {
    id: "technical-analysis",
    title: "Technical Analysis & Price Action",
    audience: "Beginners and traders",
    blurb: "Support & resistance, market structure, candlestick patterns and multi-timeframe trend reading.",
    accent: "from-blue-500/15 via-blue-50 to-sky-50",
    badge: "Price Action",
    art: "technical",
  },
  {
    id: "swing-trading",
    title: "Swing Trading Masterclass",
    audience: "Working professionals",
    blurb: "Capturing 1–4 week momentum swings with low screen time and rule-based entries & exits.",
    accent: "from-teal-500/15 via-teal-50 to-emerald-50",
    badge: "1–4 Week Swings",
    art: "swing",
  },
  {
    id: "intraday-trading",
    title: "Intraday Trading",
    audience: "Active traders",
    blurb: "Opening range setups, VWAP, order flow, liquidity sweeps and strict intraday risk rules.",
    accent: "from-amber-500/15 via-amber-50 to-orange-50",
    badge: "Day Trading",
    art: "intraday",
  },
  {
    id: "options-fno",
    title: "Options Trading (F&O)",
    audience: "Derivatives traders",
    blurb: "Option chain, OI buildup, PCR, IV crush, Greeks and defined-risk spread strategies.",
    accent: "from-emerald-500/12 via-slate-50 to-sky-50",
    badge: "Derivatives",
    art: "options",
  },
  {
    id: "tradingview-screener",
    title: "TradingView & Stock Screener Masterclass",
    audience: "Beginners and intermediate traders",
    blurb: "Custom Screener.in queries, Chartink alerts and TradingView multi-chart research workflows.",
    accent: "from-cyan-500/15 via-cyan-50 to-sky-50",
    badge: "Tools & Alerts",
    art: "screener",
  },
  {
    id: "multibagger-id",
    title: "Multibagger Stock Identification",
    audience: "Long-term investors",
    blurb: "Spotting high-ROCE small-caps, earnings acceleration and multi-year compounders early.",
    accent: "from-emerald-500/15 via-lime-50 to-emerald-50",
    badge: "Compounders",
    art: "multibagger",
  },
  {
    id: "ipo-analysis",
    title: "IPO Analysis & Investing",
    audience: "New investors",
    blurb: "Reading DRHPs, Fresh Issue vs OFS, valuation benchmarks and listing vs long-term holds.",
    accent: "from-amber-500/15 via-yellow-50 to-amber-50",
    badge: "Primary Market",
    art: "ipo",
  },
  {
    id: "trading-psychology",
    title: "Trading Psychology & Risk Management",
    audience: "Existing traders",
    blurb: "Position sizing, drawdown control, journaling and overcoming FOMO & revenge trading.",
    accent: "from-rose-500/12 via-rose-50 to-amber-50",
    badge: "Mindset & Risk",
    art: "psychology",
  },
];

function CourseCoverArt({ art }: { art: CourseCatalogItem["art"] }) {
  switch (art) {
    case "fundamental":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <rect x="20" y="66" width="24" height="28" rx="4" fill="#a7f3d0" />
          <rect x="52" y="52" width="24" height="42" rx="4" fill="#6ee7b7" />
          <rect x="84" y="38" width="24" height="56" rx="4" fill="#34d399" />
          <rect x="116" y="24" width="24" height="70" rx="4" fill="#059669" />
          <path d="M24 58 L64 46 L96 34 L128 18 L180 28 L250 14" fill="none" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
          <circle cx="250" cy="14" r="5" fill="#059669" />
          <rect x="162" y="42" width="96" height="48" rx="8" fill="#ffffff" stroke="#d1fae5" strokeWidth="1.5" />
          <text x="174" y="60" className="fill-slate-500 text-[9px] font-semibold">ROCE</text>
          <text x="174" y="77" className="fill-emerald-700 text-[15px] font-bold">28.4%</text>
        </svg>
      );
    case "tomorrow":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <line x1="24" y1="42" x2="256" y2="42" stroke="#0284c7" strokeDasharray="4 4" strokeWidth="1.5" />
          <path d="M24 82 L68 72 L106 76 L148 54 L188 42 L226 24 L256 16" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="188" cy="42" r="5" fill="#0284c7" />
          <rect x="150" y="62" width="102" height="32" rx="7" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" />
          <text x="162" y="82" className="fill-sky-700 text-[10px] font-bold">Breakout +4.8%</text>
        </svg>
      );
    case "technical":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          {[42, 74, 106, 138, 170, 202, 234].map((x, i) => {
            const up = i % 2 === 0 || i >= 4;
            const y = 76 - i * 8;
            return (
              <g key={x}>
                <line x1={x} y1={y - 12} x2={x} y2={y + 26} stroke={up ? "#059669" : "#e11d48"} strokeWidth="2" />
                <rect x={x - 6} y={y} width="12" height="16" rx="2" fill={up ? "#10b981" : "#f43f5e"} />
              </g>
            );
          })}
        </svg>
      );
    case "swing":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <path d="M20 84 Q70 28 120 62 T220 34 T260 20" fill="none" stroke="#0d9488" strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="46" r="4.5" fill="#0d9488" />
          <circle cx="170" cy="52" r="4.5" fill="#0d9488" />
          <circle cx="256" cy="22" r="5" fill="#059669" />
        </svg>
      );
    case "intraday":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <path d="M20 66 L54 48 L88 60 L122 32 L156 44 L190 22 L224 38 L258 18" fill="none" stroke="#d97706" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M20 62 Q140 48 258 32" fill="none" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="206" y="54" className="fill-sky-700 text-[9px] font-bold">VWAP</text>
        </svg>
      );
    case "options":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <line x1="24" y1="64" x2="256" y2="64" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
          <path d="M24 84 L120 84 L210 24 L256 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <text x="166" y="84" className="fill-slate-500 text-[9px] font-semibold">Payoff Curve</text>
        </svg>
      );
    case "screener":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <rect x="28" y="18" width="224" height="74" rx="10" fill="#ffffff" stroke="#cffafe" strokeWidth="1.5" />
          <rect x="42" y="30" width="90" height="8" rx="4" fill="#0891b2" opacity="0.25" />
          <rect x="42" y="48" width="196" height="10" rx="4" fill="#ecfeff" />
          <rect x="42" y="66" width="196" height="10" rx="4" fill="#ecfeff" />
          <circle cx="222" cy="34" r="7" fill="#0891b2" />
        </svg>
      );
    case "multibagger":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <path d="M24 92 Q150 86 250 16" fill="none" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="250" cy="16" r="6" fill="#059669" />
          <text x="180" y="30" className="fill-emerald-700 text-[12px] font-bold">5×–10×</text>
        </svg>
      );
    case "ipo":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <rect x="64" y="22" width="152" height="66" rx="10" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
          <text x="82" y="48" className="fill-amber-700 text-[11px] font-bold">DRHP · IPO</text>
          <rect x="82" y="58" width="76" height="10" rx="4" fill="#10b981" />
          <rect x="162" y="58" width="38" height="10" rx="4" fill="#f59e0b" />
        </svg>
      );
    case "psychology":
      return (
        <svg viewBox="0 0 280 110" className="h-full w-full">
          <circle cx="140" cy="55" r="34" fill="#ffffff" stroke="#fecdd3" strokeWidth="2" />
          <path d="M124 56 L136 68 L158 44" fill="none" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

interface Props {
  onOpenCourse: (courseId: string) => void;
  onOpenGlossary: () => void;
  onOpenMarketTalks: () => void;
  onOpenStoxDna: () => void;
}

export function CourseCatalogView({ onOpenCourse, onOpenGlossary, onOpenMarketTalks, onOpenStoxDna }: Props) {
  const progress = useProgress();
  const lvl = computeLevel(progress.xp);

  const totalCards = MODULES.reduce((acc, m) => acc + flattenModuleCards(m).length, 0);
  const solvedLabs = Object.keys(progress.stars).length;
  const doneModules = MODULES.filter((m) => progress.done[m.n] != null).length;
  const totalUnits = totalCards + MODULES.length;
  const coursePct = totalUnits > 0 ? Math.round(((solvedLabs + doneModules) / totalUnits) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Brief Catalog Intro + Academy Bar (XP & Glossary) */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
            <Sparkles className="size-3.5" />
            StoxLearn · Learn Investing &amp; Trading Interactively
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            All StoxOne Academy Courses
          </h1>
          <p className="max-w-2xl text-sm text-[var(--fg-secondary)]">
            Choose a course to start learning with live mini-markets, screeners, and interactive labs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)]">
            <Award className="size-3.5 text-[var(--brand)]" />
            Lvl {lvl.level} · {progress.xp} XP
          </span>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-secondary)] hover:border-[var(--brand)] hover:text-[var(--fg)]"
          >
            <BookOpen className="size-3.5 text-[var(--brand)]" />
            Glossary
          </button>
        </div>
      </section>

      {/* 10 Course Cards with Featured Artwork */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((c) => (
          <div
            key={c.id}
            onClick={c.live ? () => onOpenCourse(c.id) : undefined}
            role={c.live ? "button" : undefined}
            tabIndex={c.live ? 0 : undefined}
            onKeyDown={
              c.live
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenCourse(c.id);
                    }
                  }
                : undefined
            }
            className={`group flex flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] transition-all ${
              c.live
                ? "cursor-pointer border-[var(--brand)] shadow-sm hover:-translate-y-0.5 hover:shadow-md"
                : "border-[var(--border)] opacity-90"
            }`}
          >
            {/* Featured Cover Image */}
            <div className={`relative h-32 w-full bg-gradient-to-br ${c.accent} p-3 border-b border-[var(--border)]`}>
              <CourseCoverArt art={c.art} />
              <div className="absolute left-3 top-3 flex items-center gap-1.5">
                {c.live ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-2xs">
                    <CheckCircle2 className="size-3" />
                    Live Now
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs">
                    <Clock className="size-3" />
                    Upcoming
                  </span>
                )}
              </div>
              <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                {c.badge}
              </span>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between gap-4 p-4">
              <div>
                <h2 className="text-base font-bold text-[var(--fg)] group-hover:text-[var(--brand)]">
                  {c.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[var(--brand)]">
                  For {c.audience}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {c.blurb}
                </p>
              </div>

              {c.live ? (
                <div className="flex flex-col gap-2.5 pt-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[var(--fg-muted)]">Your progress</span>
                    <span className="num font-bold text-[var(--brand)]">{coursePct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-3)]">
                    <div
                      className="h-full rounded-full bg-[var(--brand)] transition-all duration-300"
                      style={{ width: `${coursePct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCourse(c.id);
                    }}
                    className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                  >
                    {coursePct > 0 ? "Continue Course" : "Open Course"}
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-center text-[11px] font-medium text-[var(--fg-muted)]">
                  Coming soon
                </div>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
