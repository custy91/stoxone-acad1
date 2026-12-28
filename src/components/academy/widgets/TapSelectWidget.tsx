"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { TapSelectParams } from "@/lib/academy/types";

interface Props {
  params: TapSelectParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function TapSelectWidget({ params, onTick, onError, onWin, won }: Props) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [wrongTapped, setWrongTapped] = useState<Set<string>>(() => new Set());
  const [slips, setSlips] = useState(0);

  const totalTargets = params.requiredCount ?? params.items.filter((i) => i.isTarget).length;

  const handleTap = (id: string, isTarget: boolean) => {
    if (won || selected.has(id)) return;
    onTick();

    if (isTarget) {
      const next = new Set(selected);
      next.add(id);
      setSelected(next);
      if (next.size >= totalTargets) {
        onWin(slips);
      }
    } else {
      onError();
      setSlips((s) => s + 1);
      setWrongTapped((prev) => new Set(prev).add(id));
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
        <span>{params.prompt}</span>
        <span className="num font-semibold text-[var(--brand)]">
          {selected.size} / {totalTargets} found
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {params.items.map((item) => {
          const isFound = selected.has(item.id) || (won && item.isTarget);
          const isWrong = wrongTapped.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTap(item.id, item.isTarget)}
              className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all ${
                isFound
                  ? "border-emerald-500/60 bg-emerald-500/12"
                  : isWrong
                  ? "border-rose-500/50 bg-rose-500/10"
                  : "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--fg)]">{item.title}</span>
                {isFound && <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />}
                {isWrong && <XCircle className="size-4 shrink-0 text-rose-600" />}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                {item.metric && (
                  <span className="rounded-md bg-[var(--surface-3)] px-2 py-0.5 font-medium text-[var(--fg-secondary)]">
                    {item.metric}
                  </span>
                )}
                {item.tag && (
                  <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 text-[var(--fg-muted)]">
                    {item.tag}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">{item.detail}</p>
              {(isFound || isWrong) && (
                <p
                  className={`mt-1 text-[11px] font-medium ${
                    item.isTarget ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {item.reason}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
