"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, FastForward, Play, XCircle } from "lucide-react";
import { TimelineReplayParams } from "@/lib/academy/types";

interface Props {
  params: TimelineReplayParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function TimelineReplayWidget({ params, onTick, onError, onWin, won }: Props) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const visibleBeats = params.beats.slice(0, step + 1);
  const currentBeat = params.beats[step];
  const atEnd = step >= params.beats.length - 1;
  const selected = params.choices.find((c) => c.id === picked);

  // SVG mini chart of Price & OPM across revealed quarters
  const W = 320;
  const H = 96;
  const padX = 24;
  const padY = 14;
  const maxPrice = Math.max(...params.beats.map((b) => b.price), 100);
  const minPrice = Math.min(...params.beats.map((b) => b.price)) * 0.85;

  const toX = (i: number) =>
    params.beats.length <= 1 ? W / 2 : padX + (i / (params.beats.length - 1)) * (W - padX * 2);
  const toY = (p: number) =>
    H - padY - ((p - minPrice) / Math.max(1, maxPrice - minPrice)) * (H - padY * 2);

  const lineD = visibleBeats
    .map((b, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(b.price).toFixed(1)}`)
    .join(" ");

  const handleAdvance = () => {
    if (atEnd) return;
    onTick();
    setStep((s) => Math.min(params.beats.length - 1, s + 1));
  };

  const handleChoice = (id: string, correct: boolean) => {
    if (won) return;
    onTick();
    setPicked(id);
    if (correct) {
      onWin(slips);
    } else {
      onError();
      setSlips((s) => s + 1);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-[var(--fg)]">{params.company}</span>
          <span className="num rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand)]">
            {currentBeat.label} ({step + 1}/{params.beats.length})
          </span>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full overflow-visible">
          <motion.path
            d={lineD}
            fill="none"
            stroke="#059669"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={false}
            animate={{ d: lineD }}
          />
          {visibleBeats.map((b, i) => (
            <g key={b.label}>
              <circle cx={toX(i)} cy={toY(b.price)} r={i === step ? 4.5 : 3} className="fill-emerald-600" />
              <text x={toX(i)} y={H - 1} textAnchor="middle" className="fill-slate-500 text-[9px]">
                {b.label}
              </text>
            </g>
          ))}
        </svg>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3"
        >
          <div className="text-xs font-bold text-[var(--fg)]">{currentBeat.headline}</div>
          <p className="mt-1 text-xs text-[var(--fg-secondary)]">{currentBeat.note}</p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs tabular-nums">
            <div className="rounded-md bg-[var(--surface-2)] px-2 py-1">
              <span className="text-[10px] text-[var(--fg-muted)]">Revenue</span>
              <div className="font-bold text-[var(--fg)]">₹{currentBeat.revenueCr} Cr</div>
            </div>
            <div className="rounded-md bg-[var(--surface-2)] px-2 py-1">
              <span className="text-[10px] text-[var(--fg-muted)]">OPM %</span>
              <div className="font-bold text-emerald-600">{currentBeat.opmPct}%</div>
            </div>
            <div className="rounded-md bg-[var(--surface-2)] px-2 py-1">
              <span className="text-[10px] text-[var(--fg-muted)]">Price</span>
              <div className="font-bold text-sky-600">₹{currentBeat.price}</div>
            </div>
          </div>
        </motion.div>

        {!atEnd && (
          <button
            type="button"
            onClick={handleAdvance}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            {step === 0 ? <Play className="size-3.5 fill-current" /> : <FastForward className="size-3.5" />}
            Advance to {params.beats[step + 1].label}
          </button>
        )}
      </div>

      {atEnd && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-[var(--fg)]">{params.question}</p>
          {params.choices.map((c) => {
            const isPicked = picked === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleChoice(c.id, c.correct)}
                className={`flex items-start gap-2 rounded-xl border p-3 text-left text-xs transition-all ${
                  isPicked && c.correct
                    ? "border-emerald-500/60 bg-emerald-50 text-emerald-900"
                    : isPicked && !c.correct
                    ? "border-rose-500/50 bg-rose-50 text-rose-900"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {isPicked && c.correct ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                ) : isPicked && !c.correct ? (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                ) : (
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-[var(--fg-muted)]" />
                )}
                <span>{c.label}</span>
              </button>
            );
          })}
          {selected && (
            <p className={`text-xs ${selected.correct ? "text-emerald-600" : "text-rose-600"}`}>
              {selected.feedback}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
