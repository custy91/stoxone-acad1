"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Scale } from "lucide-react";
import { BalanceScaleParams } from "@/lib/academy/types";

interface Props {
  params: BalanceScaleParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function BalanceScaleWidget({ params, onTick, onWin, won }: Props) {
  const [active, setActive] = useState<Set<string>>(() => new Set());

  const { bullWeight, bearWeight, tiltDeg, targetMet } = useMemo(() => {
    let bull = 0;
    let bear = 0;
    params.factors.forEach((f) => {
      if (!active.has(f.id)) return;
      if (f.side === "bull") bull += f.weight;
      else bear += f.weight;
    });
    const diff = bear - bull; // positive tilts right (bear), negative tilts left (bull)
    const tilt = Math.max(-16, Math.min(16, diff * 1.4));
    const met =
      params.targetSide === "bull"
        ? bull >= 10 && bull > bear + 4
        : bear >= 10 && bear > bull + 4;
    return { bullWeight: bull, bearWeight: bear, tiltDeg: tilt, targetMet: met };
  }, [active, params]);

  useEffect(() => {
    if (!won && targetMet) {
      onWin(0);
    }
  }, [targetMet, won, onWin]);

  const toggle = (id: string) => {
    if (won) return;
    onTick();
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-[var(--fg-muted)]">{params.prompt}</p>

      {/* Animated SVG Seesaw Scale */}
      <div className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
        <div className="mb-1 flex w-full justify-between text-xs font-semibold">
          <span className="text-emerald-600">Strengths / Quality ({bullWeight})</span>
          <span className="text-rose-600">Risks / Red Flags ({bearWeight})</span>
        </div>

        <svg viewBox="0 0 260 88" className="h-24 w-full max-w-[280px] overflow-visible">
          {/* Fulcrum */}
          <polygon points="130,44 118,80 142,80" className="fill-slate-300" />
          {/* Tilting beam */}
          <motion.g
            animate={{ rotate: tiltDeg }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            style={{ originX: "130px", originY: "44px" }}
          >
            <rect x="24" y="41" width="212" height="6" rx="3" className="fill-slate-700" />
            <circle cx="38" cy="34" r="12" className="fill-emerald-100 stroke-emerald-600" strokeWidth="2" />
            <text x="38" y="38" textAnchor="middle" className="fill-emerald-800 text-[10px] font-bold">
              {bullWeight}
            </text>
            <circle cx="222" cy="34" r="12" className="fill-rose-100 stroke-rose-600" strokeWidth="2" />
            <text x="222" y="38" textAnchor="middle" className="fill-rose-800 text-[10px] font-bold">
              {bearWeight}
            </text>
          </motion.g>
        </svg>

        <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--fg-secondary)]">
          <Scale className="size-3.5 text-[var(--brand)]" />
          <span>
            {targetMet || won
              ? params.targetSide === "bull"
                ? "Verdict: Quality Strengths clearly outweigh Risks!"
                : "Verdict: Serious Risks outweigh the positives — Avoid!"
              : "Tap factors below to weigh them on the scale"}
          </span>
        </div>
      </div>

      {/* Factor Chips */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {params.factors.map((f) => {
          const isOn = active.has(f.id);
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => toggle(f.id)}
              className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-left text-xs transition-all ${
                isOn
                  ? f.side === "bull"
                    ? "border-emerald-500/60 bg-emerald-50 text-emerald-900"
                    : "border-rose-500/60 bg-rose-50 text-rose-900"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div>
                <div className="font-semibold">{f.label}</div>
                <div className="mt-0.5 text-[11px] opacity-80">{f.detail}</div>
              </div>
              {isOn && <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
