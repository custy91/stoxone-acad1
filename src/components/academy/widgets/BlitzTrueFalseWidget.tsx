"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Flame, X } from "lucide-react";
import { BlitzTfParams } from "@/lib/academy/types";

interface Props {
  params: BlitzTfParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function BlitzTrueFalseWidget({ params, onTick, onError, onWin, won }: Props) {
  const [at, setAt] = useState(0);
  const [streak, setStreak] = useState(0);
  const [slips, setSlips] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const item = params.items[at];

  const answer = (val: boolean) => {
    if (won || !item) return;
    onTick();
    if (val === item.isTrue) {
      setStreak((s) => s + 1);
      setMsg({ ok: true, text: item.explain });
      const next = at + 1;
      if (next >= params.items.length) {
        onWin(slips);
      } else {
        setAt(next);
      }
    } else {
      onError();
      setStreak(0);
      setSlips((s) => s + 1);
      setMsg({ ok: false, text: `Not quite! ${item.explain}` });
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--fg-muted)]">{params.prompt}</span>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
              <Flame className="size-3 text-amber-600" />
              {streak}×
            </span>
          )}
          <span className="num font-semibold text-[var(--brand)]">
            {Math.min(at + (won ? 1 : 0), params.items.length)}/{params.items.length}
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {item && !won ? (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--surface-2)] p-4"
          >
            <p className="text-sm font-semibold leading-relaxed text-[var(--fg)]">
              &ldquo;{item.statement}&rdquo;
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => answer(true)}
                className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-500/40 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 hover:border-emerald-500"
              >
                <Check className="size-4" />
                TRUE / FACT
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => answer(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-rose-500/40 bg-rose-50 py-2.5 text-xs font-bold text-rose-800 hover:border-rose-500"
              >
                <X className="size-4" />
                FALSE / MYTH
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-50 p-4 text-center text-xs font-bold text-emerald-800">
            Blitz Complete!
          </div>
        )}
      </AnimatePresence>

      {msg && (
        <div
          className={`rounded-xl px-3 py-2 text-xs ${
            msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
          }`}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
