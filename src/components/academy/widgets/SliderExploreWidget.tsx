"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { formatValue } from "@/lib/academy/data-helpers";
import { SliderExploreParams } from "@/lib/academy/types";

interface Props {
  params: SliderExploreParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function SliderExploreWidget({ params, onTick, onWin, won }: Props) {
  const [vals, setVals] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    params.sliders.forEach((s) => (init[s.id] = s.start));
    return init;
  });

  const [completedGoals, setCompletedGoals] = useState<Set<string>>(() => new Set());

  const outputs = useMemo(() => {
    const out: Record<string, number> = {};
    params.outputs.forEach((o) => {
      out[o.id] = o.compute(vals);
    });
    return out;
  }, [params.outputs, vals]);

  useEffect(() => {
    if (won) return;
    const next = new Set(completedGoals);
    let changed = false;

    for (const g of params.goals) {
      if (next.has(g.id)) continue;
      const v = outputs[g.outputId];
      if (v === undefined) continue;
      const tol = g.tol ?? 1e-6;
      const hit =
        g.op === ">="
          ? v >= g.target - tol
          : g.op === "<="
          ? v <= g.target + tol
          : Math.abs(v - g.target) <= tol;
      if (hit) {
        next.add(g.id);
        changed = true;
      }
    }

    if (changed) {
      setCompletedGoals(next);
      if (next.size === params.goals.length) {
        onWin(0);
      }
    }
  }, [outputs, params.goals, completedGoals, won, onWin]);

  return (
    <div className="flex flex-col gap-4" data-no-swipe="true">
      {params.equation && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-xs font-medium text-[var(--fg-secondary)]">
          {params.equation.map((part, idx) => (
            <span
              key={idx}
              className={
                part === "=" || part === "×" || part === "÷" || part === "+"
                  ? "font-bold text-[var(--brand)]"
                  : "rounded-md bg-[var(--surface)] px-2 py-0.5 font-semibold text-[var(--fg)] shadow-2xs"
              }
            >
              {part}
            </span>
          ))}
        </div>
      )}

      {/* Animated Output Cards + Live Progress Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {params.outputs.map((o) => {
          const val = outputs[o.id];
          const primaryGoal = params.goals.find((g) => g.outputId === o.id);
          const pct =
            primaryGoal && primaryGoal.target > 0
              ? primaryGoal.op === ">="
                ? Math.min(100, Math.max(4, (val / primaryGoal.target) * 100))
                : Math.min(100, Math.max(4, (primaryGoal.target / Math.max(val, 0.01)) * 100))
              : 65;

          return (
            <motion.div
              key={o.id}
              layout
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-3.5"
            >
              <div className="text-xs font-medium text-[var(--fg-muted)]">{o.label}</div>
              <motion.div
                key={Math.round(val * 100)}
                initial={{ scale: 0.97 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.12 }}
                className={`num mt-1 text-2xl font-bold ${
                  o.tone === "brand"
                    ? "text-[var(--brand)]"
                    : o.tone === "warn"
                    ? "text-amber-600"
                    : o.tone === "danger"
                    ? "text-rose-600"
                    : "text-[var(--fg)]"
                }`}
              >
                {formatValue(val, o.format)}
              </motion.div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-3)]">
                <motion.div
                  className="h-full rounded-full bg-[var(--brand)]"
                  animate={{ width: `${pct}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sliders */}
      <div className="flex flex-col gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        {params.sliders.map((s) => (
          <div key={s.id} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[var(--fg-secondary)]">{s.label}</span>
              <span className="num rounded-md bg-[var(--surface-2)] px-2 py-0.5 text-xs font-bold text-[var(--fg)]">
                {formatValue(vals[s.id], s.format)}
              </span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={vals[s.id]}
              onChange={(e) => {
                onTick();
                setVals((prev) => ({ ...prev, [s.id]: Number(e.target.value) }));
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--surface-3)] accent-[var(--brand)]"
            />
            <div className="num flex justify-between text-[11px] text-[var(--fg-muted)]">
              <span>{formatValue(s.min, s.format)}</span>
              <span>{formatValue(s.max, s.format)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Missions */}
      <div className="flex flex-col gap-2">
        {params.goals.map((g) => {
          const done = completedGoals.has(g.id) || won;
          return (
            <motion.div
              key={g.id}
              animate={done ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.25 }}
              className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                done
                  ? "border-emerald-500/40 bg-emerald-50 text-emerald-900"
                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)]"
              }`}
            >
              {done ? (
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="size-4 shrink-0 text-[var(--fg-muted)]" />
              )}
              <span
                dangerouslySetInnerHTML={{
                  __html: g.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
