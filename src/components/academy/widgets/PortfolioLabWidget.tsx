"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { PortfolioLabParams } from "@/lib/academy/types";

interface Props {
  params: PortfolioLabParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

const SLICE_COLORS = ["#059669", "#0284c7", "#d97706", "#7c3aed", "#db2777"];

export function PortfolioLabWidget({ params, onTick, onWin, won }: Props) {
  const [weights, setWeights] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    params.stocks.forEach((s) => (init[s.symbol] = s.startPct));
    return init;
  });

  const stats = useMemo(() => {
    const total = Object.values(weights).reduce((a, b) => a + b, 0);
    const maxStock = Math.max(...Object.values(weights));
    const sectorTotals: Record<string, number> = {};
    params.stocks.forEach((s) => {
      sectorTotals[s.sector] = (sectorTotals[s.sector] ?? 0) + (weights[s.symbol] ?? 0);
    });
    const maxSector = Math.max(...Object.values(sectorTotals));
    const valid =
      total === 100 && maxStock <= params.maxSinglePct && maxSector <= params.maxSectorPct;
    return { total, maxStock, maxSector, sectorTotals, valid };
  }, [weights, params]);

  useEffect(() => {
    if (!won && stats.valid) {
      onWin(0);
    }
  }, [stats.valid, won, onWin]);

  // SVG Donut ring geometry
  const R = 34;
  const C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <div className="flex flex-col gap-3.5" data-no-swipe="true">
      {/* Donut + Metrics */}
      <div className="flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 sm:flex-row">
        <div className="relative flex size-24 shrink-0 items-center justify-center">
          <svg viewBox="0 0 88 88" className="size-24 -rotate-90">
            <circle cx="44" cy="44" r={R} fill="none" stroke="#e2e8f0" strokeWidth="10" />
            {params.stocks.map((s, idx) => {
              const w = weights[s.symbol] ?? 0;
              const segLen = (Math.min(w, 100) / 100) * C;
              const offset = -(acc / 100) * C;
              acc += w;
              return (
                <motion.circle
                  key={s.symbol}
                  cx="44"
                  cy="44"
                  r={R}
                  fill="none"
                  stroke={SLICE_COLORS[idx % SLICE_COLORS.length]}
                  strokeWidth="10"
                  strokeDasharray={`${segLen} ${C}`}
                  strokeDashoffset={offset}
                  animate={{ strokeDasharray: `${segLen} ${C}`, strokeDashoffset: offset }}
                  transition={{ type: "spring", stiffness: 240, damping: 24 }}
                />
              );
            })}
          </svg>
          <span className="num absolute text-xs font-bold text-[var(--fg)]">{stats.total}%</span>
        </div>

        <div className="grid w-full grid-cols-3 gap-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-[11px] text-[var(--fg-muted)]">Allocated</div>
            <div
              className={`num text-base font-bold ${
                stats.total === 100 ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              {stats.total}%
            </div>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-[11px] text-[var(--fg-muted)]">Max Stock</div>
            <div
              className={`num text-base font-bold ${
                stats.maxStock <= params.maxSinglePct ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {stats.maxStock}%
            </div>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <div className="text-[11px] text-[var(--fg-muted)]">Max Sector</div>
            <div
              className={`num text-base font-bold ${
                stats.maxSector <= params.maxSectorPct ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {stats.maxSector}%
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
        {params.stocks.map((s, idx) => {
          const w = weights[s.symbol] ?? 0;
          const inr = Math.round((params.capitalInr * w) / 100);
          return (
            <div key={s.symbol} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: SLICE_COLORS[idx % SLICE_COLORS.length] }}
                  />
                  <span className="font-semibold text-[var(--fg)]">{s.symbol}</span>
                  <span className="text-[var(--fg-muted)]">· {s.sector}</span>
                </div>
                <div className="num text-[var(--fg-secondary)]">
                  <strong className={w > params.maxSinglePct ? "text-rose-600" : "text-[var(--fg)]"}>
                    {w}%
                  </strong>{" "}
                  (₹{inr.toLocaleString("en-IN")})
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={45}
                step={5}
                value={w}
                onChange={(e) => {
                  onTick();
                  setWeights((prev) => ({ ...prev, [s.symbol]: Number(e.target.value) }));
                }}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[var(--surface-3)] accent-[var(--brand)]"
              />
            </div>
          );
        })}
      </div>

      <div
        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
          stats.valid || won
            ? "border-emerald-500/40 bg-emerald-50 text-emerald-800"
            : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-muted)]"
        }`}
      >
        {stats.valid || won ? (
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
        ) : (
          <AlertTriangle className="size-4 shrink-0 text-amber-600" />
        )}
        <span>{params.goalText}</span>
      </div>
    </div>
  );
}
