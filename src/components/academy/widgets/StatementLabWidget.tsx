"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { StatementLabParams } from "@/lib/academy/types";

interface Props {
  params: StatementLabParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function StatementLabWidget({ params, onTick, onError, onWin, won }: Props) {
  const [picked, setPicked] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const selectedOpt = params.options.find((o) => o.id === picked);

  const handlePick = (optId: string, correct: boolean) => {
    onTick();
    setPicked(optId);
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
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[var(--fg)]">{params.company}</h4>
            <p className="text-xs text-[var(--fg-muted)]">{params.subtitle}</p>
          </div>
          <span className="rounded-full bg-[var(--surface-3)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)]">
            3-Year Financial Summary
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                <th className="py-2 pr-3 text-left font-medium uppercase tracking-wider">Metric</th>
                {params.columns.map((c) => (
                  <th key={c} className="px-2 py-2 text-right font-medium uppercase tracking-wider">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {params.rows.map((r, i) => (
                <tr
                  key={i}
                  className={`border-b border-[var(--border)] last:border-0 ${
                    r.highlight ? "bg-[var(--surface-2)] font-semibold" : ""
                  }`}
                >
                  <td className="py-2.5 pr-3 text-left text-[var(--fg-secondary)]">
                    <div className="flex items-center gap-1.5">
                      <span>{r.label}</span>
                      {r.flag === "bad" && <AlertTriangle className="size-3.5 text-rose-600" />}
                      {r.flag === "warn" && <AlertTriangle className="size-3.5 text-amber-600" />}
                    </div>
                  </td>
                  {r.values.map((v, vi) => (
                    <td
                      key={vi}
                      className={`px-2 py-2.5 text-right ${
                        typeof v === "number" && v < 0
                          ? "font-semibold text-rose-600"
                          : r.flag === "bad" && vi === r.values.length - 1
                          ? "text-rose-600"
                          : "text-[var(--fg)]"
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Diagnostic question */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-[var(--fg)]">{params.question}</p>
        <div className="flex flex-col gap-2">
          {params.options.map((opt) => {
            const isPicked = picked === opt.id;
            const showRight = isPicked && opt.correct;
            const showWrong = isPicked && !opt.correct;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={won}
                onClick={() => handlePick(opt.id, opt.correct)}
                className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                  showRight
                    ? "border-emerald-500/50 bg-emerald-500/12 text-emerald-900"
                    : showWrong
                    ? "border-rose-500/50 bg-rose-500/12 text-rose-900"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {showRight ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                ) : showWrong ? (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                ) : (
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-[var(--fg-muted)]" />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
        {selectedOpt && (
          <p
            className={`mt-1 text-xs ${
              selectedOpt.correct ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {selectedOpt.feedback}
          </p>
        )}
      </div>
    </div>
  );
}
