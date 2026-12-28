"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, RotateCcw, Sparkles, Star, Trophy } from "lucide-react";
import { playError, playTick, playWin } from "@/lib/academy/sound";
import { markGameWon, usePrefs, useProgress } from "@/lib/academy/storage";
import { GameSpec } from "@/lib/academy/types";
import { BalanceScaleWidget } from "./widgets/BalanceScaleWidget";
import { BlitzTrueFalseWidget } from "./widgets/BlitzTrueFalseWidget";
import { FillBlankWidget } from "./widgets/FillBlankWidget";
import { MarketSimChartWidget } from "./widgets/MarketSimChartWidget";
import { OrderSequenceWidget } from "./widgets/OrderSequenceWidget";
import { PairMatchWidget } from "./widgets/PairMatchWidget";
import { PortfolioLabWidget } from "./widgets/PortfolioLabWidget";
import { PredictRevealWidget } from "./widgets/PredictRevealWidget";
import { QuoteInspectorWidget } from "./widgets/QuoteInspectorWidget";
import { ScreenerLabWidget } from "./widgets/ScreenerLabWidget";
import { SliderExploreWidget } from "./widgets/SliderExploreWidget";
import { SortMatchWidget } from "./widgets/SortMatchWidget";
import { StatementLabWidget } from "./widgets/StatementLabWidget";
import { SwipeDeckWidget } from "./widgets/SwipeDeckWidget";
import { TapSelectWidget } from "./widgets/TapSelectWidget";
import { TimelineReplayWidget } from "./widgets/TimelineReplayWidget";
import { ValuationLabWidget } from "./widgets/ValuationLabWidget";

interface Props {
  spec: GameSpec;
  classNo: number;
  cardId: string;
  onReveal: () => void;
  onXp?: (xp: number) => void;
}

export function GameStage({ spec, classNo, cardId, onReveal, onXp }: Props) {
  const prefs = usePrefs();
  const progress = useProgress();
  const savedStars = progress.stars[`${classNo}:${cardId}`] ?? 0;

  const [won, setWon] = useState(false);
  const [earnedStars, setEarnedStars] = useState<number | null>(null);
  const [earnedXp, setEarnedXp] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [hintIdx, setHintIdx] = useState(-1);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setWon(false);
    setEarnedStars(null);
    setEarnedXp(0);
    setHintIdx(-1);
  }, [classNo, cardId, resetKey]);

  useEffect(() => {
    if (won || !spec.hints.length) return;
    if (hintIdx >= spec.hints.length - 1) return;
    const delay = hintIdx < 0 ? 9000 : 14000;
    timerRef.current = window.setTimeout(() => {
      setHintIdx((i) => Math.min(spec.hints.length - 1, i + 1));
    }, delay);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [won, hintIdx, spec.hints.length, resetKey]);

  const handleTick = useCallback(() => {
    playTick(prefs.sound);
  }, [prefs.sound]);

  const handleErr = useCallback(() => {
    playError(prefs.sound);
  }, [prefs.sound]);

  const handleWin = useCallback(
    (slips: number) => {
      if (won) return;
      const stars = slips <= 0 ? 3 : slips <= 2 ? 2 : 1;
      setWon(true);
      setEarnedStars(stars);
      playWin(prefs.sound);
      const xp = markGameWon(classNo, cardId, stars);
      setEarnedXp(xp);
      if (xp > 0) onXp?.(xp);
      onReveal();
    },
    [won, prefs.sound, classNo, cardId, onReveal, onXp]
  );

  return (
    <motion.div
      layout
      className="relative flex flex-col gap-3.5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-sm sm:p-5"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand)]">
            <Sparkles className="size-3" />
            Interactive Lab
          </span>
          {savedStars > 0 && (
            <span className="inline-flex items-center gap-0.5 text-xs text-amber-600">
              {Array.from({ length: 3 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-3.5 ${
                    i < savedStars ? "fill-amber-400 text-amber-500" : "text-slate-300"
                  }`}
                />
              ))}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {spec.hints.length > 0 && !won && (
            <button
              type="button"
              onClick={() => setHintIdx((i) => (i + 1) % spec.hints.length)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              <HelpCircle className="size-3.5" />
              Hint
            </button>
          )}
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
          >
            <RotateCcw className="size-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Goal */}
      <p className="text-xs font-semibold text-[var(--fg-secondary)]">{spec.goal}</p>

      {/* Widget Body */}
      <div key={`${classNo}:${cardId}:${resetKey}`}>
        {spec.type === "slider-explore" && (
          <SliderExploreWidget params={spec.params} onTick={handleTick} onWin={handleWin} won={won} />
        )}
        {spec.type === "statement-lab" && (
          <StatementLabWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "screener-lab" && (
          <ScreenerLabWidget params={spec.params} onTick={handleTick} onWin={handleWin} won={won} />
        )}
        {spec.type === "tap-select" && (
          <TapSelectWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "sort-match" && (
          <SortMatchWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "predict-reveal" && (
          <PredictRevealWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "valuation-lab" && (
          <ValuationLabWidget params={spec.params} onTick={handleTick} onWin={handleWin} won={won} />
        )}
        {spec.type === "portfolio-lab" && (
          <PortfolioLabWidget params={spec.params} onTick={handleTick} onWin={handleWin} won={won} />
        )}
        {spec.type === "timeline-replay" && (
          <TimelineReplayWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "balance-scale" && (
          <BalanceScaleWidget params={spec.params} onTick={handleTick} onWin={handleWin} won={won} />
        )}
        {spec.type === "order-sequence" && (
          <OrderSequenceWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "quote-inspector" && (
          <QuoteInspectorWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "swipe-deck" && (
          <SwipeDeckWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "fill-blank" && (
          <FillBlankWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "pair-match" && (
          <PairMatchWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "blitz-tf" && (
          <BlitzTrueFalseWidget
            params={spec.params}
            onTick={handleTick}
            onError={handleErr}
            onWin={handleWin}
            won={won}
          />
        )}
        {spec.type === "market-sim-chart" && (
          <MarketSimChartWidget
            params={spec.params}
            onTick={handleTick}
            onWin={handleWin}
            won={won}
          />
        )}
      </div>

      {/* Progressive Hint Banner */}
      <AnimatePresence>
        {hintIdx >= 0 && !won && spec.hints[hintIdx] && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            className="rounded-xl border border-amber-500/40 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900"
          >
            <strong className="font-semibold text-amber-800">Hint: </strong>
            {spec.hints[hintIdx]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Win Banner */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <motion.div
                initial={{ rotate: -20, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 14 }}
              >
                <Trophy className="size-4 text-amber-500" />
              </motion.div>
              <span>Lab Completed!</span>
              {earnedStars && (
                <span className="inline-flex items-center gap-0.5">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.08 * i, type: "spring", stiffness: 400 }}
                    >
                      <Star
                        className={`size-3.5 ${
                          i < earnedStars ? "fill-amber-400 text-amber-500" : "text-emerald-300"
                        }`}
                      />
                    </motion.span>
                  ))}
                </span>
              )}
            </div>
            {earnedXp > 0 && (
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="num rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white"
              >
                +{earnedXp} XP
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
