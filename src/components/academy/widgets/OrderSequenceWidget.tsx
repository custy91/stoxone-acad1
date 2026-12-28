"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, CheckCircle2, XCircle } from "lucide-react";
import { OrderSequenceParams } from "@/lib/academy/types";

interface Props {
  params: OrderSequenceParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function OrderSequenceWidget({ params, onTick, onError, onWin, won }: Props) {
  // Deterministic initial shuffle (rotate by 1 so it's never already solved)
  const [order, setOrder] = useState(() => {
    const arr = [...params.steps];
    if (arr.length >= 2) {
      const first = arr.shift()!;
      arr.push(first);
    }
    if (arr.length >= 3) {
      const tmp = arr[0];
      arr[0] = arr[1];
      arr[1] = tmp;
    }
    return arr;
  });
  const [checkedWrong, setCheckedWrong] = useState(false);
  const [slips, setSlips] = useState(0);

  const move = (idx: number, dir: -1 | 1) => {
    if (won) return;
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    onTick();
    setCheckedWrong(false);
    setOrder((prev) => {
      const next = [...prev];
      const tmp = next[idx];
      next[idx] = next[target];
      next[target] = tmp;
      return next;
    });
  };

  const verify = () => {
    onTick();
    const isCorrect = order.every((s, idx) => s.id === params.steps[idx].id);
    if (isCorrect) {
      setCheckedWrong(false);
      onWin(slips);
    } else {
      onError();
      setSlips((s) => s + 1);
      setCheckedWrong(true);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-[var(--fg-muted)]">{params.prompt}</p>

      <div className="flex flex-col gap-2">
        {order.map((step, idx) => {
          const isRightSpot = won || step.id === params.steps[idx].id;
          return (
            <motion.div
              key={step.id}
              layout
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs ${
                won && isRightSpot
                  ? "border-emerald-500/50 bg-emerald-50 text-emerald-900"
                  : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--fg)]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="num flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[11px] font-bold text-[var(--brand)]">
                  {idx + 1}
                </span>
                <div>
                  <div className="font-semibold">{step.label}</div>
                  {step.hint && <div className="text-[11px] text-[var(--fg-muted)]">{step.hint}</div>}
                </div>
              </div>

              {!won && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg)] disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === order.length - 1}
                    onClick={() => move(idx, 1)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg)] disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {checkedWrong && !won && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-50 px-3 py-2 text-xs text-rose-800">
          <XCircle className="size-4 shrink-0 text-rose-600" />
          <span>Not quite in the right order yet — adjust the steps and check again.</span>
        </div>
      )}

      {!won && (
        <button
          type="button"
          onClick={verify}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
        >
          <CheckCircle2 className="size-4" />
          Check Sequence
        </button>
      )}
    </div>
  );
}
