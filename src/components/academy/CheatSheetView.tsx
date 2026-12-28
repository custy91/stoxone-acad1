"use client";

import { ArrowLeft, BookOpen, CheckCircle2, Play, Printer } from "lucide-react";
import { ModuleClass } from "@/lib/academy/types";

interface Props {
  mod: ModuleClass;
  onBack: () => void;
  onOpenModule: () => void;
}

export function CheatSheetView({ mod, onBack, onOpenModule }: Props) {
  const handlePrint = () => {
    document.body.classList.add("ac-printing");
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove("ac-printing");
      }, 300);
    }, 50);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Course path
        </button>
        <span className="flex-1" />
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]"
        >
          <Printer className="size-3.5" />
          Print / Save PDF
        </button>
        <button
          type="button"
          onClick={onOpenModule}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 py-1.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Play className="size-3.5 fill-current" />
          Open Module {mod.n}
        </button>
      </div>

      <div className="ac-pr flex flex-col gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <header className="flex items-start gap-3 border-b border-[var(--border)] pb-5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
            <BookOpen className="size-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
              Module {mod.n} Cheat Sheet · {mod.levelLabel}
            </div>
            <h1 className="mt-0.5 text-xl font-bold text-[var(--fg)]">{mod.title}</h1>
            <p className="mt-1 text-sm text-[var(--fg-secondary)]">{mod.blurb}</p>
          </div>
        </header>

        {/* Key Takeaways */}
        <section>
          <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Core Takeaways
          </h2>
          <ul className="flex flex-col gap-2">
            {mod.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--fg-secondary)]">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Formulas */}
        <section>
          <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Key Formulas & Rules
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {mod.cheatSheet.formulas.map((f, i) => (
              <div
                key={i}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5"
              >
                <div className="text-xs font-semibold text-[var(--fg)]">{f.name}</div>
                <div className="mt-1 font-mono text-xs text-[var(--brand)]">{f.expr}</div>
                <div className="mt-1 text-[11px] text-[var(--fg-muted)]">{f.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Practical & Checklist */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Research Checklist
            </h3>
            <ul className="mt-2.5 flex flex-col gap-2">
              {mod.cheatSheet.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[var(--fg-secondary)]">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-600">
              Practical Assignment
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {mod.practical}
            </p>
          </div>
        </section>

        {mod.syllabusTopics && mod.syllabusTopics.length > 0 && (
          <section>
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Module {mod.n} Complete Syllabus ({mod.syllabusTopics.length} Topics)
            </h2>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {mod.syllabusTopics.map((t, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--fg-secondary)]"
                >
                  <span className="num font-semibold text-[var(--brand)]">{i + 1}.</span> {t}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
