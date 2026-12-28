"use client";

import { useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Clock,
  FileText,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface Props {
  onOpenStoxDna: () => void;
  onOpenStoxLearn: () => void;
}

export function StoxAdviceView({ onOpenStoxDna, onOpenStoxLearn }: Props) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-xs sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200">
            <Clock className="size-3.5" />
            Upcoming Service
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-bold text-[var(--brand)]">
            <ShieldCheck className="size-3.5" />
            SEBI-Registered Research Advisory
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
          StoxAdvice · Institutional-Grade Equity Research &amp; Advisory
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          We are preparing a transparent, SEBI-compliant Research Analyst &amp; Advisory desk for
          Indian equity investors — combining deep fundamental due diligence with clear entry,
          allocation, and risk-management frameworks.
        </p>

        {/* Waitlist */}
        <div className="mt-6 max-w-md">
          {joined ? (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="size-4 shrink-0" />
              You&apos;re on the early-access list! We&apos;ll notify you when StoxAdvice launches.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                setJoined(true);
              }}
              className="flex flex-wrap gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for early access..."
                className="min-w-[210px] flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2.5 text-xs text-[var(--fg)] focus:border-[var(--brand)] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2.5 text-xs font-bold text-white hover:brightness-95"
              >
                <BellRing className="size-3.5" />
                Notify Me
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: <FileText className="size-5 text-[var(--brand)]" />,
              title: "High-Conviction Research Reports",
              desc: "Detailed initiating coverage with valuation models, scuttlebutt notes, and key monitorables.",
            },
            {
              icon: <LineChart className="size-5 text-[var(--brand)]" />,
              title: "Model Portfolios & Rebalancing",
              desc: "Goal-aligned large-cap, flexi-cap, and emerging compounder baskets with quarterly reviews.",
            },
            {
              icon: <ShieldCheck className="size-5 text-[var(--brand)]" />,
              title: "Transparent Track Record",
              desc: "Every call timestamped with clear thesis-invalidation triggers and SEBI disclosure compliance.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
            >
              {f.icon}
              <h2 className="mt-2.5 text-sm font-bold text-[var(--fg)]">{f.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[var(--fg-muted)]">
            <Sparkles className="size-3.5 text-[var(--brand)]" />
            Meanwhile, explore our live tools:
          </span>
          <button
            type="button"
            onClick={onOpenStoxDna}
            className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-1.5 font-bold text-[var(--fg)] hover:border-[var(--brand)]"
          >
            Open StoxDNA
          </button>
          <button
            type="button"
            onClick={onOpenStoxLearn}
            className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-1.5 font-bold text-[var(--fg)] hover:border-[var(--brand)]"
          >
            Explore StoxLearn
          </button>
        </div>
      </section>
    </div>
  );
}
