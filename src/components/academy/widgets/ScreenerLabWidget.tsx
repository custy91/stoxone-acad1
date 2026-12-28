"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Filter } from "lucide-react";
import { INDIAN_SCREENER_UNIVERSE } from "@/lib/academy/data-helpers";
import { ScreenerLabParams } from "@/lib/academy/types";

interface Props {
  params: ScreenerLabParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function ScreenerLabWidget({ params, onTick, onWin, won }: Props) {
  const [filterVals, setFilterVals] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    params.filters.forEach((f) => (init[f.id] = f.start));
    return init;
  });

  const matching = useMemo(() => {
    return INDIAN_SCREENER_UNIVERSE.filter((stock) =>
      params.filters.every((f) => {
        const val = stock[f.id];
        const threshold = filterVals[f.id];
        return f.op === ">=" ? val >= threshold : val <= threshold;
      })
    );
  }, [params.filters, filterVals]);

  const isTargetMet = useMemo(() => {
    if (matching.length === 0 || matching.length > params.targetSymbols.length) return false;
    const targetSet = new Set(params.targetSymbols);
    return matching.every((s) => targetSet.has(s.symbol));
  }, [matching, params.targetSymbols]);

  useEffect(() => {
    if (!won && isTargetMet) {
      onWin(0);
    }
  }, [isTargetMet, won, onWin]);

  return (
    <div className="flex flex-col gap-4" data-no-swipe="true">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand)]">
          <Filter className="size-3.5" />
          Screener.in Live Query
        </div>
        <code className="block text-xs leading-relaxed text-[var(--fg-secondary)]">
          {params.filters
            .map(
              (f) =>
                `${f.label.replace("Min ", "").replace("Max ", "")} ${f.op} ${filterVals[f.id]}${f.unit}`
            )
            .join("  AND  ")}
        </code>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 sm:grid-cols-2">
        {params.filters.map((f) => (
          <div key={f.id} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--fg-secondary)]">{f.label}</span>
              <span className="num font-bold text-[var(--brand)]">
                {f.op} {filterVals[f.id]}
                {f.unit}
              </span>
            </div>
            <input
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={filterVals[f.id]}
              onChange={(e) => {
                onTick();
                setFilterVals((prev) => ({ ...prev, [f.id]: Number(e.target.value) }));
              }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[var(--surface-3)] accent-[var(--brand)]"
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--fg-secondary)]">
            Matching NSE/BSE Stocks:{" "}
            <strong className="num text-[var(--fg)]">{matching.length}</strong> /{" "}
            {INDIAN_SCREENER_UNIVERSE.length}
          </span>
          {(isTargetMet || won) && (
            <motion.span
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
            >
              <CheckCircle2 className="size-3.5 text-emerald-600" /> Clean Shortlist!
            </motion.span>
          )}
        </div>

        <div className="max-h-56 overflow-y-auto overflow-x-auto">
          <table className="w-full border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                <th className="py-1.5 pr-2 text-left font-medium">Stock</th>
                <th className="px-2 py-1.5 text-right font-medium">ROCE</th>
                <th className="px-2 py-1.5 text-right font-medium">5Y Sales</th>
                <th className="px-2 py-1.5 text-right font-medium">D/E</th>
                <th className="px-2 py-1.5 text-right font-medium">CFO/PAT</th>
                <th className="pl-2 py-1.5 text-right font-medium">P/E</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {matching.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-4 text-center text-[var(--fg-muted)]">
                      Too strict — no stocks match. Loosen one filter.
                    </td>
                  </tr>
                ) : (
                  matching.map((s) => (
                    <motion.tr
                      key={s.symbol}
                      layout
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="border-b border-[var(--border)] last:border-0"
                    >
                      <td className="py-2 pr-2 text-left">
                        <div className="font-semibold text-[var(--fg)]">{s.symbol}</div>
                        <div className="text-[10px] text-[var(--fg-muted)]">{s.sector}</div>
                      </td>
                      <td className="px-2 py-2 text-right font-semibold text-emerald-600">{s.roce}%</td>
                      <td className="px-2 py-2 text-right text-[var(--fg-secondary)]">{s.salesGrowth5Y}%</td>
                      <td className="px-2 py-2 text-right text-[var(--fg-secondary)]">
                        {s.debtToEquity.toFixed(2)}
                      </td>
                      <td className="px-2 py-2 text-right text-[var(--fg-secondary)]">
                        {s.cfoToPat.toFixed(2)}×
                      </td>
                      <td className="pl-2 py-2 text-right text-[var(--fg-secondary)]">{s.pe || "—"}</td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-[var(--fg-muted)]">{params.goalText}</p>
    </div>
  );
}
