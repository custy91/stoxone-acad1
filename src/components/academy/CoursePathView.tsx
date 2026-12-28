"use client";

import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Dna,
  FileText,
  Flame,
  Layers,
  Newspaper,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { flattenModuleCards, LEVELS, MODULES } from "@/lib/academy/curriculum";
import { computeLevel, computeStreak, resetAllProgress, useProgress } from "@/lib/academy/storage";

interface Props {
  onBackToCatalog: () => void;
  onOpenModule: (c: number, i?: number) => void;
  onOpenNotes: (c: number) => void;
  onOpenGlossary: () => void;
  onOpenMarketTalks: () => void;
  onOpenStoxDna: () => void;
}

export function CoursePathView({ onBackToCatalog, onOpenModule, onOpenNotes, onOpenGlossary, onOpenMarketTalks, onOpenStoxDna }: Props) {
  const progress = useProgress();
  const lvl = computeLevel(progress.xp);
  const streak = computeStreak(progress.days);

  const totalCards = MODULES.reduce((acc, m) => acc + flattenModuleCards(m).length, 0);
  const completedCards = Object.keys(progress.cards).length;
  const solvedLabs = Object.keys(progress.stars).length;
  const doneModules = MODULES.filter((m) => progress.done[m.n] != null).length;
  const totalUnits = totalCards + MODULES.length;
  const completedUnits = solvedLabs + doneModules;
  const coursePct = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  // Determine resume target
  let resumeMod = MODULES[0];
  let resumeIdx = 0;
  let hasStarted = false;
  if (progress.last) {
    const found = MODULES.find((m) => m.n === progress.last?.c);
    if (found) {
      resumeMod = found;
      resumeIdx = Math.min(progress.last.i, flattenModuleCards(found).length - 1);
      hasStarted = true;
    }
  } else {
    const firstUndone = MODULES.find((m) => progress.done[m.n] == null);
    if (firstUndone) resumeMod = firstUndone;
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Hero + Stats Card */}
      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-7 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
              <Sparkles className="size-3.5" />
              Learn Fundamental Analysis by Doing
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
              Fundamental Stock Finder
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
              Master Indian stock research from absolute beginner to building your own multi-factor
              stock-selection system. Play with live Screener.in queries, financial statements,
              DCF valuation, and portfolio sizing — one interactive lab at a time.
            </p>
          </div>

          {/* Overall Course Completion Bar */}
          <div className="flex flex-col gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--fg)]">Course Completion</span>
              <div className="flex items-center gap-2.5">
                <span className="num font-bold text-[var(--brand)]">
                  {coursePct}% · {solvedLabs}/{totalCards} labs · {doneModules}/{MODULES.length} quizzes
                </span>
                <button
                  type="button"
                  onClick={onOpenGlossary}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--fg)] hover:border-[var(--brand)]"
                >
                  <BookOpen className="size-3 text-[var(--brand)]" />
                  Glossary
                </button>
                {progress.xp > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Reset all local course progress?")) {
                        resetAllProgress();
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  >
                    <RotateCcw className="size-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-3)]">
              <div
                className="h-full rounded-full bg-[var(--brand)] transition-all duration-300"
                style={{ width: `${coursePct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenModule(resumeMod.n, resumeIdx)}
              className="ac-nudge inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:brightness-110 active:scale-[0.98]"
              data-nudge={!hasStarted ? "true" : undefined}
            >
              <Play className="size-4 fill-current" />
              {hasStarted ? `Continue Module ${resumeMod.n}` : "Start Module 1"}
              <ArrowRight className="size-4" />
            </button>
            <span className="text-xs text-[var(--fg-muted)]">
              {completedCards}/{totalCards} cards read · Progress saved on this device
            </span>
          </div>
        </div>

        {/* Stats Column */}
        <dl className="grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-4 md:flex md:flex-col md:justify-center md:gap-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
              <Award className="size-3.5 text-[var(--brand)]" />
              Level {lvl.level} · XP
            </dt>
            <dd className="num mt-0.5 text-xl font-bold text-[var(--fg)]">{progress.xp}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
              <Flame className={`size-3.5 ${streak >= 2 ? "text-amber-600" : "text-[var(--fg-muted)]"}`} />
              {streak >= 2 ? "Day streak" : "Active days"}
            </dt>
            <dd className="num mt-0.5 text-xl font-bold text-[var(--fg)]">
              {streak >= 2 ? streak : progress.days.length}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
              <Layers className="size-3.5 text-emerald-600" />
              Modules done
            </dt>
            <dd className="num mt-0.5 text-xl font-bold text-[var(--fg)]">
              {doneModules}
              <span className="text-sm font-normal text-[var(--fg-muted)]">/{MODULES.length}</span>
            </dd>
          </div>
        </dl>
      </section>

      {/* 4-Level Curriculum Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {LEVELS.map((level) => {
          const mods = MODULES.filter((m) => m.level === level.n);
          const levelDone = mods.filter((m) => progress.done[m.n] != null).length;

          return (
            <div
              key={level.n}
              className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-base font-bold text-[var(--fg)]">{level.name}</h2>
                <span className="num text-xs font-medium text-[var(--fg-muted)]">
                  {levelDone}/{mods.length} done
                </span>
              </div>
              <p className="-mt-1.5 text-xs text-[var(--fg-muted)]">{level.desc}</p>

              <ul className="mt-1 flex flex-col gap-2.5">
                {mods.map((m) => {
                  const isDone = progress.done[m.n] != null;
                  const modCards = flattenModuleCards(m);
                  const cardsCount = modCards.length;
                  const modSolved = modCards.filter(
                    (c) => (progress.stars[`${m.n}:${c.card.id}`] ?? 0) > 0
                  ).length;
                  const modPct = Math.round(
                    ((modSolved + (isDone ? 1 : 0)) / (cardsCount + 1)) * 100
                  );
                  const isNext = m.n === resumeMod.n;

                  return (
                    <li
                      key={m.n}
                      className={`group rounded-xl border p-3.5 transition-all ${
                        isNext
                          ? "border-[var(--brand)]/50 bg-[var(--brand-soft)]"
                          : "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenModule(m.n, 0)}
                          className="flex-1 text-left"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="num rounded-md bg-[var(--surface-3)] px-2 py-0.5 text-[11px] font-semibold text-[var(--fg-secondary)]">
                              Module {m.n}
                            </span>
                            <span className="text-[11px] text-[var(--fg-muted)]">
                              {m.levelLabel} · {m.lessons.length} lessons · {cardsCount} labs · {m.topicsCount} syllabus topics
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                                <CheckCircle2 className="size-3.5" />
                                Done
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--brand)]">
                            {m.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                            {m.blurb}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2.5">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                              <div
                                className="h-full rounded-full bg-[var(--brand)] transition-all duration-300"
                                style={{ width: `${modPct}%` }}
                              />
                            </div>
                            <span className="num text-[11px] font-semibold text-[var(--fg-muted)]">
                              {modSolved}/{cardsCount} labs · {modPct}%
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenNotes(m.n)}
                          title="Cheat sheet"
                          className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                        >
                          <FileText className="size-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      {/* Capstone Final Project Banner */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-500/8 p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">
              Capstone · Final Stock Research Project
            </span>
            <h2 className="mt-0.5 text-base font-bold text-[var(--fg)]">
              Research 5 Indian Listed Companies & Build an Investment Report
            </h2>
            <p className="mt-1 text-xs text-[var(--fg-secondary)]">
              Apply your complete 12-module framework: Business Moat, 5Y Financials, Screener.in
              checks, Governance Audit, Valuation & Portfolio Sizing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModule(12, 0)}
            className="mt-3 inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white hover:brightness-110 sm:mt-0"
          >
            Try Portfolio Lab
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
