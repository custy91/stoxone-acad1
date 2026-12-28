"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { SortMatchParams } from "@/lib/academy/types";

interface Props {
  params: SortMatchParams;
  onTick: () => void;
  onError: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function SortMatchWidget({ params, onTick, onError, onWin, won }: Props) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [activeItem, setActiveItem] = useState<string | null>(params.items[0]?.id ?? null);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);

  const remaining = params.items.filter((it) => !placed[it.id]);

  const handleAssign = (bucketId: string) => {
    const targetId = activeId();
    if (!targetId || won) return;
    const item = params.items.find((i) => i.id === targetId);
    if (!item) return;
    onTick();

    if (item.bucket === bucketId) {
      setWrongMsg(null);
      const next = { ...placed, [item.id]: bucketId };
      setPlaced(next);
      const nextRemaining = params.items.filter((i) => !next[i.id]);
      setActiveItem(nextRemaining[0]?.id ?? null);
      if (nextRemaining.length === 0) {
        onWin(slips);
      }
    } else {
      onError();
      setSlips((s) => s + 1);
      setWrongMsg(`"${item.label}" doesn't belong in that bucket — try the other one.`);
    }
  };

  function activeId() {
    if (activeItem && !placed[activeItem]) return activeItem;
    return remaining[0]?.id ?? null;
  }

  const currentId = activeId();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-[var(--fg-muted)]">{params.prompt}</p>

      {/* Queue of items */}
      {remaining.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {remaining.map((item) => {
            const isSel = item.id === currentId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  isSel
                    ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--fg)]"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {wrongMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-800">
          <XCircle className="size-4 shrink-0 text-rose-600" />
          <span>{wrongMsg}</span>
        </div>
      )}

      {/* Buckets */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {params.buckets.map((b) => {
          const itemsInBucket = params.items.filter((i) => placed[i.id] === b.id);
          return (
            <button
              key={b.id}
              type="button"
              disabled={!currentId || won}
              onClick={() => handleAssign(b.id)}
              className="flex min-h-[120px] flex-col gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 text-left transition-colors hover:border-[var(--brand)] disabled:cursor-default disabled:hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="text-sm font-semibold text-[var(--fg)]">{b.label}</div>
                {b.desc && <div className="text-[11px] text-[var(--fg-muted)]">{b.desc}</div>}
              </div>
              <div className="mt-1 flex flex-col gap-1.5">
                {itemsInBucket.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center gap-1.5 rounded-md bg-emerald-500/12 px-2.5 py-1 text-xs text-emerald-800"
                  >
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                    <span>{it.label}</span>
                  </div>
                ))}
                {itemsInBucket.length === 0 && currentId && (
                  <div className="mt-2 text-[11px] italic text-[var(--fg-muted)]">
                    Tap here to place selected item
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
