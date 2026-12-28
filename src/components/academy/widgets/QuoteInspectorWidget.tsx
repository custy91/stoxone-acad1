"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, SearchCheck, XCircle } from "lucide-react";
import { QuoteInspectorParams } from "@/lib/academy/types";

interface Props {
  params: QuoteInspectorParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function QuoteInspectorWidget({ params, onTick, onError, onWin, won }: Props) {
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const [wrong, setWrong] = useState<Set<string>>(() => new Set());
  const [lastClue, setLastClue] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const inspect = (id: string, isTarget: boolean, clue: string) => {
    if (won || found.has(id)) return;
    onTick();
    setLastClue(clue);
    if (isTarget) {
      const next = new Set(found);
      next.add(id);
      setFound(next);
      if (next.size >= params.requiredCount) {
        onWin(slips);
      }
    } else {
      onError();
      setSlips((s) => s + 1);
      setWrong((prev) => new Set(prev).add(id));
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Mock NSE/BSE Stock Quote Header */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[var(--fg)]">{params.symbol}</span>
              <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--fg-muted)]">
                NSE · {params.sector}
              </span>
            </div>
            <div className="text-xs text-[var(--fg-secondary)]">{params.company}</div>
          </div>
          <div className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)]">
            <SearchCheck className="size-4" />
            <span className="num">
              {found.size}/{params.requiredCount} inspected
            </span>
          </div>
        </div>

        <p className="mt-2.5 text-xs text-[var(--fg-muted)]">{params.prompt}</p>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {params.hotspots.map((h) => {
            const isFound = found.has(h.id) || (won && h.isTarget);
            const isWrong = wrong.has(h.id);
            return (
              <motion.button
                key={h.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => inspect(h.id, h.isTarget, h.clue)}
                className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition-all ${
                  isFound
                    ? "border-emerald-500/60 bg-emerald-50"
                    : isWrong
                    ? "border-rose-500/50 bg-rose-50"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand)]"
                }`}
              >
                <div className="flex w-full items-center justify-between text-[11px] text-[var(--fg-muted)]">
                  <span>{h.label}</span>
                  {isFound && <CheckCircle2 className="size-3.5 text-emerald-600" />}
                  {isWrong && <XCircle className="size-3.5 text-rose-600" />}
                </div>
                <div className="num mt-1 text-sm font-bold text-[var(--fg)]">{h.value}</div>
                {h.sub && <div className="text-[10px] text-[var(--fg-muted)]">{h.sub}</div>}
              </motion.button>
            );
          })}
        </div>
      </div>

      {lastClue && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-xs text-[var(--fg-secondary)]">
          <strong className="text-[var(--fg)]">Inspector Note: </strong>
          {lastClue}
        </div>
      )}
    </div>
  );
}
