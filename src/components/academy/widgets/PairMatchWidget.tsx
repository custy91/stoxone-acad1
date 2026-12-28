"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Link2 } from "lucide-react";
import { PairMatchParams } from "@/lib/academy/types";

interface Props {
  params: PairMatchParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function PairMatchWidget({ params, onTick, onError, onWin, won }: Props) {
  // Deterministic rotation for right-hand column so pairs don't align 1:1
  const rightColumn = useMemo(() => {
    const arr = params.pairs.map((p) => ({ id: p.id, label: p.right }));
    if (arr.length > 1) {
      const first = arr.shift()!;
      arr.push(first);
    }
    return arr;
  }, [params.pairs]);

  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(() => new Set());
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const handleRightTap = (rightId: string) => {
    if (won || matched.has(rightId) || !pickedLeft) return;
    onTick();

    if (pickedLeft === rightId) {
      const next = new Set(matched);
      next.add(rightId);
      setMatched(next);
      setPickedLeft(null);
      if (next.size >= params.pairs.length) {
        onWin(slips);
      }
    } else {
      onError();
      setSlips((s) => s + 1);
      setShakeId(rightId);
      setPickedLeft(null);
      window.setTimeout(() => setShakeId(null), 450);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--fg-muted)]">{params.prompt}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--brand)] num">
          <Link2 className="size-3.5" />
          {matched.size}/{params.pairs.length} pairs
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Left Column */}
        <div className="flex flex-col gap-2">
          {params.pairs.map((p) => {
            const isMatched = matched.has(p.id) || won;
            const isPicked = pickedLeft === p.id;
            return (
              <motion.button
                key={p.id}
                type="button"
                disabled={isMatched}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  onTick();
                  setPickedLeft(p.id);
                }}
                className={`flex items-center justify-between rounded-xl border-2 px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                  isMatched
                    ? "border-emerald-500/40 bg-emerald-50 text-emerald-800 opacity-75"
                    : isPicked
                    ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span>{p.left}</span>
                {isMatched && <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />}
              </motion.button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-2">
          {rightColumn.map((r) => {
            const isMatched = matched.has(r.id) || won;
            const isShaking = shakeId === r.id;
            return (
              <motion.button
                key={r.id}
                type="button"
                disabled={isMatched || !pickedLeft}
                animate={isShaking ? { x: [-5, 5, -4, 4, 0] } : {}}
                transition={{ duration: 0.3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleRightTap(r.id)}
                className={`rounded-xl border-2 px-3 py-2.5 text-left text-xs font-medium transition-all ${
                  isMatched
                    ? "border-emerald-500/40 bg-emerald-50 text-emerald-800 opacity-75"
                    : isShaking
                    ? "border-rose-500 bg-rose-50 text-rose-800"
                    : pickedLeft
                    ? "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--brand)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)]"
                }`}
              >
                {r.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
