"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileText,
  Lightbulb,
  Maximize2,
  Minimize2,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { flattenModuleCards } from "@/lib/academy/curriculum";
import { playError, playTick, playWin } from "@/lib/academy/sound";
import {
  markCardSeen,
  markLessonDone,
  markQuizDone,
  setPref,
  usePrefs,
  useProgress,
} from "@/lib/academy/storage";
import { ModuleClass } from "@/lib/academy/types";
import { GameStage } from "./GameStage";

interface Props {
  mod: ModuleClass;
  nextMod?: ModuleClass;
  index: number;
  onGo: (idx: number) => void;
  onFinish: () => void;
  onExit: () => void;
  onNotes: () => void;
  onGlossary: () => void;
}

export function SlidePlayerView({
  mod,
  nextMod,
  index,
  onGo,
  onFinish,
  onExit,
  onNotes,
  onGlossary,
}: Props) {
  const flat = useMemo(() => flattenModuleCards(mod), [mod]);
  const total = flat.length;
  const isQuiz = index >= total;
  const current = isQuiz ? undefined : flat[index];

  const prefs = usePrefs();
  const progress = useProgress();

  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [deeperOpen, setDeeperOpen] = useState(true);
  const [lessonBreak, setLessonBreak] = useState<{ lessonIdx: number; xp: number } | null>(null);
  const [xpToast, setXpToast] = useState<{ amount: number; key: number } | null>(null);
  const [nudge, setNudge] = useState(false);

  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizPicks, setQuizPicks] = useState<Record<number, number>>({});
  const [quizAt, setQuizAt] = useState(0);

  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const showXp = useCallback((amount: number) => {
    if (amount <= 0) return;
    setXpToast({ amount, key: Date.now() });
  }, []);

  // Mark card seen & scroll to top on every card/step change
  useEffect(() => {
    if (!isQuiz && current) {
      markCardSeen(mod.n, current.card.id, index);
    }
    setDeeperOpen(true);
    setNudge(false);
    window.scrollTo(0, 0);
  }, [mod.n, index, isQuiz, current, lessonBreak]);

  // Reset quiz state when entering quiz
  useEffect(() => {
    if (isQuiz) {
      setQuizStarted(false);
      setQuizPicks({});
      setQuizAt(0);
    }
  }, [isQuiz, mod.n]);

  // 25s idle nudge
  useEffect(() => {
    const t = window.setTimeout(() => setNudge(true), 25000);
    return () => window.clearTimeout(t);
  }, [index, lessonBreak, isQuiz]);

  const handleNext = useCallback(() => {
    if (lessonBreak) {
      setLessonBreak(null);
      onGo(index + 1);
      return;
    }
    if (isQuiz) return;

    if (current && current.inLesson === current.lessonSize - 1 && prefs.breaks) {
      const xp = markLessonDone(mod.n, current.lesson);
      if (xp > 0) showXp(xp);
      setLessonBreak({ lessonIdx: current.lesson, xp });
      return;
    }
    onGo(index + 1);
  }, [lessonBreak, isQuiz, current, prefs.breaks, mod.n, index, onGo, showXp]);

  const handlePrev = useCallback(() => {
    if (lessonBreak) {
      setLessonBreak(null);
      return;
    }
    if (index > 0) onGo(index - 1);
  }, [lessonBreak, index, onGo]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape" && prefs.focus) {
        setPref("focus", false);
        return;
      }
      const target = e.target as Element | null;
      if (target?.closest('input, textarea, select, [role="slider"]')) return;

      if (e.key === "ArrowRight" || (e.key === " " && !target?.closest("button, a"))) {
        if (!isQuiz) {
          e.preventDefault();
          handleNext();
        }
      } else if (e.key === "ArrowLeft") {
        if (index > 0 || lessonBreak) {
          e.preventDefault();
          handlePrev();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prefs.focus, isQuiz, index, lessonBreak, handleNext, handlePrev]);

  const quizDone = isQuiz && quizStarted && quizAt >= mod.quiz.length;
  const quizScore = useMemo(
    () => mod.quiz.filter((q, idx) => quizPicks[idx] === q.a).length,
    [mod.quiz, quizPicks]
  );

  useEffect(() => {
    if (quizDone) {
      const gained = markQuizDone(mod.n, quizScore);
      if (gained > 0) showXp(gained);
      playWin(prefs.sound);
    }
  }, [quizDone, mod.n, quizScore, prefs.sound, showXp]);

  const cardRevealed = current ? !!revealedCards[current.card.id] || (progress.stars[`${mod.n}:${current.card.id}`] ?? 0) > 0 : false;

  return (
    <div
      className={`ac-root mx-auto flex min-h-screen w-full flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6 ${
        prefs.focus ? "max-w-[1400px]" : "max-w-6xl"
      }`}
      data-large={prefs.large ? "true" : undefined}
      data-presenting={prefs.focus ? "true" : undefined}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") return;
        const el = e.target as Element | null;
        if (el?.closest("svg, canvas, input, button, a, [role='slider'], [data-no-swipe]")) {
          swipeStart.current = null;
          return;
        }
        swipeStart.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const s = swipeStart.current;
        swipeStart.current = null;
        if (!s) return;
        const dx = e.clientX - s.x;
        const dy = e.clientY - s.y;
        if (Math.abs(dx) > 56 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
          if (dx < 0 && !isQuiz) handleNext();
          if (dx > 0 && (index > 0 || lessonBreak)) handlePrev();
        }
      }}
    >
      {/* Top Player Header */}
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="size-3.5" />
            Course path
          </button>
          <span className="text-xs text-[var(--fg-muted)]">/</span>
          <span className="text-xs font-semibold text-[var(--fg)]">
            Module {mod.n}: {mod.short}
          </span>
        </div>

        {/* Progress Dots + % */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            {flat.map((item, idx) => (
              <button
                key={item.card.id}
                type="button"
                onClick={() => {
                  setLessonBreak(null);
                  onGo(idx);
                }}
                title={item.card.title}
                className={`h-2 rounded-full transition-all ${
                  !isQuiz && idx === index
                    ? "w-6 bg-[var(--brand)]"
                    : idx < index || isQuiz
                    ? "w-2 bg-emerald-500/60"
                    : "w-2 bg-[var(--surface-3)]"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => {
                setLessonBreak(null);
                onGo(total);
              }}
              title="Module Quiz"
              className={`h-2 rounded-full transition-all ${
                isQuiz ? "w-6 bg-amber-400" : "w-2 bg-[var(--surface-3)]"
              }`}
            />
          </div>
          <span className="num text-[11px] font-semibold text-[var(--fg-muted)]">
            {Math.round(((isQuiz ? total : index + 1) / (total + 1)) * 100)}%
          </span>
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-1.5">
          {xpToast && (
            <span
              key={xpToast.key}
              className="num rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-800"
            >
              +{xpToast.amount} XP
            </span>
          )}
          <button
            type="button"
            onClick={onNotes}
            title="Cheat sheet"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            <FileText className="size-3.5" />
            <span className="hidden sm:inline">Cheat sheet</span>
          </button>
          <button
            type="button"
            onClick={onGlossary}
            title="Glossary"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            <BookOpen className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPref("sound", !prefs.sound)}
            title={prefs.sound ? "Mute sound" : "Enable sound"}
            className="rounded-full border border-[var(--border)] p-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            {prefs.sound ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setPref("large", !prefs.large)}
            title="Toggle large text"
            className={`rounded-full border px-2 py-1 text-xs font-semibold ${
              prefs.large
                ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                : "border-[var(--border)] text-[var(--fg-secondary)]"
            }`}
          >
            Aa
          </button>
          <button
            type="button"
            onClick={() => setPref("focus", !prefs.focus)}
            title="Focus / Presentation mode"
            className="hidden rounded-full border border-[var(--border)] p-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg)] sm:inline-flex"
          >
            {prefs.focus ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {lessonBreak ? (
            <motion.div
              key={`break-${lessonBreak.lessonIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto my-8 flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600">
                <Award className="size-6" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
                Lesson Complete
              </div>
              <h2 className="ac-t-title font-bold text-[var(--fg)]">
                {mod.lessons[lessonBreak.lessonIdx]?.title}
              </h2>
              {lessonBreak.xp > 0 && (
                <span className="num rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-800">
                  +{lessonBreak.xp} XP Earned
                </span>
              )}
              <button
                type="button"
                onClick={handleNext}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110"
              >
                {index >= total - 1 ? "Continue to Module Quiz" : "Next Lesson"}
                <ArrowRight className="size-4" />
              </button>
            </motion.div>
          ) : isQuiz ? (
            <motion.div
              key={`quiz-${mod.n}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto flex max-w-2xl flex-col gap-5 py-4"
            >
              {!quizStarted ? (
                <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
                    <Sparkles className="size-4" />
                    Before the quiz · Quick Recap
                  </div>
                  <h2 className="ac-t-title font-bold text-[var(--fg)]">
                    What you learned in Module {mod.n}
                  </h2>
                  <ul className="flex flex-col gap-2.5">
                    {mod.points.map((pt, i) => (
                      <li
                        key={i}
                        className="ac-t-body flex items-start gap-2.5 text-[var(--fg-secondary)]"
                      >
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-3.5 text-xs text-[var(--fg-secondary)]">
                    <strong className="text-amber-600">Practical Assignment: </strong>
                    {mod.practical}
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setQuizStarted(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                    >
                      Start Module {mod.n} Quiz ({mod.quiz.length} Questions)
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>
              ) : quizDone ? (
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center">
                  <Award className="size-10 text-amber-600" />
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
                    Module {mod.n} Complete
                  </div>
                  <h2 className="ac-t-title font-bold text-[var(--fg)]">
                    Score: {quizScore} / {mod.quiz.length}
                  </h2>
                  <p className="text-sm text-[var(--fg-secondary)]">
                    You&apos;ve unlocked the Module {mod.n} completion badge. Review the cheat sheet
                    anytime or move straight to the next module.
                  </p>
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={onNotes}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                    >
                      <FileText className="size-3.5" />
                      Open Cheat Sheet
                    </button>
                    <button
                      type="button"
                      onClick={onFinish}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2 text-sm font-semibold text-white hover:brightness-110"
                    >
                      {nextMod ? `Next: Module ${nextMod.n}` : "Back to Course Path"}
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>
              ) : (
                (() => {
                  const q = mod.quiz[quizAt];
                  const picked = quizPicks[quizAt];
                  const answered = picked !== undefined;
                  return (
                    <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6">
                      <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
                        <span>
                          Question {quizAt + 1} of {mod.quiz.length}
                        </span>
                        <span className="num">Module {mod.n} Quiz</span>
                      </div>
                      <h2 className="text-lg font-semibold text-[var(--fg)]">{q.q}</h2>
                      <div className="flex flex-col gap-2.5">
                        {q.options.map((opt, oi) => {
                          const isPicked = picked === oi;
                          const isCorrect = oi === q.a;
                          return (
                            <button
                              key={oi}
                              type="button"
                              disabled={answered}
                              onClick={() => {
                                setQuizPicks((prev) => ({ ...prev, [quizAt]: oi }));
                                if (isCorrect) playTick(prefs.sound);
                                else playError(prefs.sound);
                              }}
                              className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm transition-all ${
                                answered && isCorrect
                                  ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-900"
                                  : answered && isPicked && !isCorrect
                                  ? "border-rose-500/60 bg-rose-500/10 text-rose-900"
                                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
                              }`}
                            >
                              {answered && isCorrect ? (
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                              ) : answered && isPicked ? (
                                <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                              ) : (
                                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--fg-muted)]" />
                              )}
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="flex flex-col gap-3 rounded-xl bg-[var(--surface-2)] p-3.5">
                          <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">
                            <strong className="text-[var(--fg)]">Explanation: </strong>
                            {q.explain}
                          </p>
                          <button
                            type="button"
                            onClick={() => setQuizAt((a) => a + 1)}
                            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 py-1.5 text-xs font-semibold text-white"
                          >
                            {quizAt + 1 < mod.quiz.length ? "Next Question" : "See Results"}
                            <ArrowRight className="size-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()
              )}
            </motion.div>
          ) : current ? (
            <motion.div
              key={`${mod.n}-${current.card.id}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              {/* Left: Concept, Examples & Syllabus (Read First) */}
              <div className="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
                    <span>{current.lessonTitle}</span>
                    <span className="text-[var(--fg-muted)]">·</span>
                    <span className="num text-[var(--fg-muted)]">
                      Card {index + 1}/{total}
                    </span>
                  </div>

                  <h1 className="ac-t-title font-bold text-[var(--fg)]">
                    {current.card.title}
                  </h1>

                  <div className="flex flex-col gap-2.5 text-[var(--fg-secondary)]">
                    {current.card.body.map((p, i) => (
                      <p key={i} className="ac-t-body">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* Key Takeaway */}
                  <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-3.5">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand)]">
                      <Lightbulb className="size-3.5" />
                      Key Idea
                    </div>
                    <p className="ac-t-key font-medium text-[var(--fg)]">{current.card.key}</p>
                  </div>

                  {/* Unlocked Reveal after completing interactive lab */}
                  {cardRevealed && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-900"
                    >
                      <strong className="font-semibold text-emerald-800">What you just saw: </strong>
                      {current.card.reveal}
                    </motion.div>
                  )}

                  {/* Optional Deeper Dive Drawer */}
                  {current.card.deeper && (
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <button
                        type="button"
                        onClick={() => setDeeperOpen((o) => !o)}
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                      >
                        <span>Deeper dive &amp; worked example</span>
                        <ChevronDown
                          className={`size-4 transition-transform ${deeperOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {deeperOpen && (
                        <div className="flex flex-col gap-2.5 border-t border-[var(--border)] px-3.5 py-3 text-xs text-[var(--fg-secondary)]">
                          {current.card.deeper.more.map((m, i) => (
                            <p key={i}>{m}</p>
                          ))}
                          {current.card.deeper.example && (
                            <div className="rounded-lg bg-[var(--surface-2)] p-2.5">
                              {current.card.deeper.example.steps.map((st, si) => (
                                <div key={si} className="num text-[11px]">
                                  • {st}
                                </div>
                              ))}
                              <div className="mt-1 font-semibold text-[var(--brand)]">
                                → {current.card.deeper.example.result}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Interactive Lab Stage (Try After Reading) */}
              <div className="lg:sticky lg:top-6 lg:self-start">
                <GameStage
                  spec={current.card.game}
                  classNo={mod.n}
                  cardId={current.card.id}
                  onReveal={() =>
                    setRevealedCards((prev) => ({ ...prev, [current.card.id]: true }))
                  }
                  onXp={showXp}
                />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation Bar */}
      {!lessonBreak && !isQuiz && (
        <footer className="flex items-center justify-between border-t border-[var(--border)] pt-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] disabled:opacity-35"
          >
            <ArrowLeft className="size-3.5" />
            Previous
          </button>

          <span className="hidden text-xs text-[var(--fg-muted)] sm:inline">
            Use ← / → keys or swipe
          </span>

          <button
            type="button"
            onClick={handleNext}
            data-nudge={nudge ? "true" : undefined}
            className="ac-nudge inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            {index === total - 1 ? "Module Quiz" : "Next"}
            <ArrowRight className="size-3.5" />
          </button>
        </footer>
      )}
    </div>
  );
}
