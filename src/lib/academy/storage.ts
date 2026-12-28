import { useSyncExternalStore } from "react";
import { PrefsState, ProgressState } from "./types";

const PROGRESS_KEY = "stoxone-academy-progress-v1";
const PREFS_KEY = "stoxone-academy-prefs-v1";

const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  cards: {},
  lessons: {},
  stars: {},
  seen: {},
  done: {},
  days: [],
};

const DEFAULT_PREFS: PrefsState = {
  large: false,
  focus: false,
  breaks: true,
  sound: true,
};

let cachedProgress: ProgressState | null = null;
let cachedPrefs: PrefsState | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function withToday(p: ProgressState): ProgressState {
  const t = todayStr();
  if (p.days[p.days.length - 1] === t) return p;
  return { ...p, days: [...p.days, t].slice(-60) };
}

function readProgress(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  if (cachedProgress) return cachedProgress;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      cachedProgress = {
        xp: typeof parsed.xp === "number" ? parsed.xp : 0,
        cards: parsed.cards ?? {},
        lessons: parsed.lessons ?? {},
        stars: parsed.stars ?? {},
        seen: parsed.seen ?? {},
        done: parsed.done ?? {},
        days: Array.isArray(parsed.days) ? parsed.days : [],
        last: parsed.last,
      };
      return cachedProgress;
    }
  } catch {
    // ignore
  }
  cachedProgress = DEFAULT_PROGRESS;
  return cachedProgress;
}

function writeProgress(next: ProgressState) {
  cachedProgress = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  notify();
}

function readPrefs(): PrefsState {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (cachedPrefs) return cachedPrefs;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PrefsState>;
      cachedPrefs = {
        large: typeof parsed.large === "boolean" ? parsed.large : DEFAULT_PREFS.large,
        focus: typeof parsed.focus === "boolean" ? parsed.focus : DEFAULT_PREFS.focus,
        breaks: typeof parsed.breaks === "boolean" ? parsed.breaks : DEFAULT_PREFS.breaks,
        sound: typeof parsed.sound === "boolean" ? parsed.sound : DEFAULT_PREFS.sound,
      };
      return cachedPrefs;
    }
  } catch {
    // ignore
  }
  cachedPrefs = DEFAULT_PREFS;
  return cachedPrefs;
}

export function setPref<K extends keyof PrefsState>(key: K, value: PrefsState[K]) {
  const next = { ...readPrefs(), [key]: value };
  cachedPrefs = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PROGRESS_KEY || e.key === null) cachedProgress = null;
    if (e.key === PREFS_KEY || e.key === null) cachedPrefs = null;
    cb();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, readProgress, () => DEFAULT_PROGRESS);
}

export function usePrefs(): PrefsState {
  return useSyncExternalStore(subscribe, readPrefs, () => DEFAULT_PREFS);
}

export function markCardSeen(classNo: number, cardId: string, cardIndex: number) {
  const p = readProgress();
  const key = `${classNo}:${cardId}`;
  const isNew = !p.cards[key];
  const prevSeen = p.seen[classNo] ?? -1;
  const needsUpdate =
    isNew ||
    cardIndex > prevSeen ||
    p.last?.c !== classNo ||
    p.last?.i !== cardIndex ||
    p.days[p.days.length - 1] !== todayStr();

  if (!needsUpdate) return;
  writeProgress(
    withToday({
      ...p,
      cards: isNew ? { ...p.cards, [key]: 1 } : p.cards,
      seen: { ...p.seen, [classNo]: Math.max(cardIndex, prevSeen) },
      xp: p.xp + (isNew ? 5 : 0),
      last: { c: classNo, i: cardIndex },
    })
  );
}

export function markGameWon(classNo: number, cardId: string, stars: number): number {
  const p = readProgress();
  const key = `${classNo}:${cardId}`;
  const prev = p.stars[key] ?? 0;
  const best = Math.max(prev, stars);
  const gained = (prev === 0 ? 10 : 0) + Math.max(0, best - prev) * 5;
  if (gained === 0 && prev === best) return 0;
  writeProgress(
    withToday({
      ...p,
      stars: { ...p.stars, [key]: best },
      xp: p.xp + gained,
    })
  );
  return gained;
}

export function markLessonDone(classNo: number, lessonIdx: number): number {
  const p = readProgress();
  const key = `${classNo}:${lessonIdx}`;
  if (p.lessons[key]) return 0;
  writeProgress(
    withToday({
      ...p,
      lessons: { ...p.lessons, [key]: 1 },
      xp: p.xp + 15,
    })
  );
  return 15;
}

export function markQuizDone(classNo: number, score: number): number {
  const p = readProgress();
  const isFirst = p.done[classNo] == null;
  const best = Math.max(score, p.done[classNo] ?? 0);
  if (!isFirst && p.done[classNo] === best) return 0;
  const gained = isFirst ? 25 + 5 * score : 0;
  writeProgress(
    withToday({
      ...p,
      done: { ...p.done, [classNo]: best },
      xp: p.xp + gained,
    })
  );
  return gained;
}

export function computeLevel(xp: number): { level: number; current: number; next: number } {
  const thresholds = [0, 60, 150, 280, 450, 660, 920, 1250, 1650, 2100];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) level = i + 1;
  }
  const current = thresholds[level - 1] ?? 0;
  const next = thresholds[level] ?? current + 500;
  return { level, current, next };
}

export function computeStreak(days: string[]): number {
  if (!days.length) return 0;
  const set = new Set(days);
  const d = new Date();
  const fmt = (dt: Date) =>
    `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  if (!set.has(fmt(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (set.has(fmt(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function resetAllProgress() {
  writeProgress(DEFAULT_PROGRESS);
}
