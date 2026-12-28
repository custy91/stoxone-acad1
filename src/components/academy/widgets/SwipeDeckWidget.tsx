"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Flame } from "lucide-react";
import { SwipeDeckParams } from "@/lib/academy/types";

interface Props {
  params: SwipeDeckParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function SwipeDeckWidget({ params, onTick, onError, onWin, won }: Props) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<-1 | 1>(1);
  const [streak, setStreak] = useState(0);
  const [slips, setSlips] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const card = params.cards[idx];

  const handleSwipe = (choice: "left" | "right") => {
    if (won || !card) return;
    onTick();
    setDir(choice === "left" ? -1 : 1);

    if (choice === card.answer) {
      setStreak((s) => s + 1);
      setFeedback({ ok: true, text: card.explain });
      const nextIdx = idx + 1;
      if (nextIdx >= params.cards.length) {
        onWin(slips);
      } else {
        setIdx(nextIdx);
      }
    } else {
      onError();
      setStreak(0);
      setSlips((s) => s + 1);
      setFeedback({ ok: false, text: `Oops! ${card.explain}` });
    }
  };

  return (
    <div className="flex flex-col gap-3.5" data-no-swipe="true">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--fg-muted)]">{params.prompt}</span>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
              <Flame className="size-3 text-amber-600" />
              {streak} streak
            </span>
          )}
          <span className="num font-semibold text-[var(--brand)]">
            {Math.min(idx + (won ? 1 : 0), params.cards.length)}/{params.cards.length}
          </span>
        </div>
      </div>

      {/* Stacked Card Deck */}
      <div className="relative min-h-[156px]">
        <AnimatePresence mode="wait" custom={dir}>
          {card && !won ? (
            <motion.div
              key={card.id}
              custom={dir}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, x: dir * 160, rotate: dir * 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="flex flex-col justify-between rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--surface-2)] p-4 shadow-sm"
            >
              <div>
                {card.tag && (
                  <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--brand)]">
                    {card.tag}
                  </span>
                )}
                <h4 className="mt-2 text-base font-bold text-[var(--fg)]">{card.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">{card.detail}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[140px] items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-50 p-4 text-center text-sm font-bold text-emerald-800"
            >
              All {params.cards.length} cards sorted!
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tactile Duolingo-style Left / Right Action Buttons */}
      {!won && card && (
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSwipe("left")}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-rose-500/30 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-800 transition-colors hover:border-rose-500/60"
          >
            <ArrowLeft className="size-4" />
            {params.leftLabel}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSwipe("right")}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-500/30 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 transition-colors hover:border-emerald-500/60"
          >
            {params.rightLabel}
            <ArrowRight className="size-4" />
          </motion.button>
        </div>
      )}

      {feedback && (
        <motion.div
          key={feedback.text}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl px-3 py-2 text-xs ${
            feedback.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
          }`}
        >
          {feedback.text}
        </motion.div>
      )}
    </div>
  );
}
