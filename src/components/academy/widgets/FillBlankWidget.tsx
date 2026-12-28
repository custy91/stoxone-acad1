"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { FillBlankParams } from "@/lib/academy/types";

interface Props {
  params: FillBlankParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function FillBlankWidget({ params, onTick, onError, onWin, won }: Props) {
  const blanks = useMemo(
    () =>
      params.segments.filter(
        (s): s is { blankId: string; answer: string } => typeof s !== "string"
      ),
    [params.segments]
  );

  const [filled, setFilled] = useState<Record<string, string>>({});
  const [wrongMsg, setWrongMsg] = useState(false);
  const [slips, setSlips] = useState(0);

  const usedWords = new Set(Object.values(filled));
  const nextBlank = blanks.find((b) => !filled[b.blankId]);

  const handleTapWord = (word: string) => {
    if (won || !nextBlank || usedWords.has(word)) return;
    onTick();
    setWrongMsg(false);
    setFilled((prev) => ({ ...prev, [nextBlank.blankId]: word }));
  };

  const handleClearBlank = (blankId: string) => {
    if (won || !filled[blankId]) return;
    onTick();
    setWrongMsg(false);
    setFilled((prev) => {
      const next = { ...prev };
      delete next[blankId];
      return next;
    });
  };

  const handleCheck = () => {
    onTick();
    const allCorrect = blanks.every((b) => filled[b.blankId] === b.answer);
    if (allCorrect) {
      setWrongMsg(false);
      onWin(slips);
    } else {
      onError();
      setSlips((s) => s + 1);
      setWrongMsg(true);
    }
  };

  const allFilled = blanks.every((b) => !!filled[b.blankId]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-[var(--fg-muted)]">{params.prompt}</p>

      {/* Sentence with interactive blank slots */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-4 text-sm leading-relaxed text-[var(--fg)]">
        {params.segments.map((seg, i) => {
          if (typeof seg === "string") {
            return <span key={i}>{seg}</span>;
          }
          const val = filled[seg.blankId];
          const isActive = nextBlank?.blankId === seg.blankId;
          return (
            <motion.button
              key={seg.blankId}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleClearBlank(seg.blankId)}
              className={`min-w-[96px] rounded-xl border-2 px-3 py-1 text-xs font-bold transition-all ${
                won
                  ? "border-emerald-500 bg-emerald-100 text-emerald-900"
                  : val
                  ? "border-[var(--brand)] bg-[var(--surface)] text-[var(--brand)] shadow-2xs"
                  : isActive
                  ? "border-dashed border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                  : "border-dashed border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-muted)]"
              }`}
            >
              {val ?? "tap chip"}
            </motion.button>
          );
        })}
      </div>

      {/* Duolingo Word Bank */}
      <div className="flex flex-wrap gap-2">
        {params.bank.map((word) => {
          const isUsed = usedWords.has(word);
          return (
            <motion.button
              key={word}
              type="button"
              disabled={isUsed || won}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleTapWord(word)}
              className={`rounded-xl border-b-2 px-3.5 py-2 text-xs font-semibold transition-all ${
                isUsed
                  ? "border-transparent bg-[var(--surface-3)] text-transparent select-none"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] shadow-2xs hover:border-[var(--brand)] hover:text-[var(--brand)]"
              }`}
            >
              {word}
            </motion.button>
          );
        })}
      </div>

      {wrongMsg && !won && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-50 px-3 py-2 text-xs text-rose-800">
          <XCircle className="size-4 shrink-0 text-rose-600" />
          <span>Not quite right — tap any filled chip to swap it out and try again.</span>
        </div>
      )}

      {!won && (
        <button
          type="button"
          disabled={!allFilled}
          onClick={handleCheck}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-40"
        >
          <CheckCircle2 className="size-4" />
          Check Answer
        </button>
      )}
    </div>
  );
}
