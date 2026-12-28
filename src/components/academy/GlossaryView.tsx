"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { GLOSSARY } from "@/lib/academy/curriculum";

interface Props {
  initialQuery: string;
  onQueryChange: (q: string) => void;
  onBack: () => void;
  onOpenModule: (c: number) => void;
}

export function GlossaryView({ initialQuery, onQueryChange, onBack, onOpenModule }: Props) {
  const [q, setQ] = useState(initialQuery);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(s) ||
        g.short.toLowerCase().includes(s) ||
        g.definition.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Course path
        </button>
        <span className="text-xs text-[var(--fg-muted)]">{filtered.length} terms</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[var(--fg)]">Fundamental Analysis Glossary</h1>
        <p className="mt-1 text-sm text-[var(--fg-secondary)]">
          Plain-English definitions for Indian stock research, ratios, and filings.
        </p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--fg-muted)]" />
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            onQueryChange(e.target.value);
          }}
          placeholder="Search terms (e.g. ROCE, CWIP, Pledge, PEG)..."
          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--fg)] outline-none focus:border-[var(--brand)]"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((item) => (
          <div
            key={item.term}
            className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div>
              <div className="text-sm font-bold text-[var(--fg)]">{item.term}</div>
              <div className="mt-0.5 text-xs font-medium text-[var(--brand)]">{item.short}</div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                {item.definition}
              </p>
              {item.example && (
                <p className="mt-1.5 rounded-lg bg-[var(--surface-2)] px-2.5 py-1.5 text-[11px] text-[var(--fg-muted)]">
                  Example: {item.example}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenModule(item.classNo)}
              className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-[var(--brand)] hover:underline"
            >
              Learn in Module {item.classNo}
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
