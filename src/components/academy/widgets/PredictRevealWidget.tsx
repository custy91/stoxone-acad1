"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { PredictRevealParams } from "@/lib/academy/types";

interface Props {
  params: PredictRevealParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function PredictRevealWidget({ params, onTick, onError, onWin, won }: Props) {
  const [picked, setPicked] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const selected = params.choices.find((c) => c.id === picked);

  const handleChoose = (id: string, correct: boolean) => {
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
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand)]">
          <Sparkles className="size-3.5" />
          Case Scenario
        </div>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">{params.scenario}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {params.metrics.map((m, i) => (
            <div key={i} className="rounded-lg bg-[var(--surface-2)] p-2.5">
              <div className="text-[11px] text-[var(--fg-muted)]">{m.label}</div>
              <div
                className={`num mt-0.5 text-sm font-semibold ${
                  m.tone === "good" ? "text-emerald-600" : m.tone === "bad" ? "text-rose-600" : "text-[var(--fg)]"
                }`}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-[var(--fg)]">{params.question}</p>
        {params.choices.map((c) => {
          const isPicked = picked === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleChoose(c.id, c.correct)}
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-all ${
                isPicked && c.correct
                  ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-900"
                  : isPicked && !c.correct
                  ? "border-rose-500/50 bg-rose-500/10 text-rose-900"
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
          <p className={`mt-1 text-xs ${selected.correct ? "text-emerald-600" : "text-rose-600"}`}>
            {selected.outcome}
          </p>
        )}
      </div>
    </div>
  );
}
