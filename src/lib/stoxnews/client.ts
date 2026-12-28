import { useSyncExternalStore } from "react";
import { StoxNewsUserPrefs } from "./types";

const PREFS_KEY = "stoxnews-user-prefs-v1";

function genClientId() {
  return `sn-usr-${Math.random().toString(36).slice(2, 10)}`;
}

const DEFAULT_PREFS: StoxNewsUserPrefs = {
  clientId: "sn-usr-default",
  watchlist: ["BEL", "HDFCBANK", "TCS", "RELIANCE"],
  portfolio: ["ICICIBANK", "HAL"],
  favouriteSectors: ["Banking", "Defence", "IT"],
  marketCapTiers: ["Large Cap", "Mid Cap"],
  interests: ["F&O Stocks", "IPOs", "Corporate Actions"],
  savedArticleIds: [],
  readArticleIds: [],
  savedEventIds: [],
  reminderEventIds: [],
};

let cached: StoxNewsUserPrefs | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function readPrefs(): StoxNewsUserPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (cached) return cached;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<StoxNewsUserPrefs>;
      cached = {
        clientId: p.clientId || genClientId(),
        watchlist: Array.isArray(p.watchlist) ? p.watchlist : DEFAULT_PREFS.watchlist,
        portfolio: Array.isArray(p.portfolio) ? p.portfolio : DEFAULT_PREFS.portfolio,
        favouriteSectors: Array.isArray(p.favouriteSectors) ? p.favouriteSectors : DEFAULT_PREFS.favouriteSectors,
        marketCapTiers: Array.isArray(p.marketCapTiers) ? p.marketCapTiers : DEFAULT_PREFS.marketCapTiers,
        interests: Array.isArray(p.interests) ? p.interests : DEFAULT_PREFS.interests,
        savedArticleIds: Array.isArray(p.savedArticleIds) ? p.savedArticleIds : [],
        readArticleIds: Array.isArray(p.readArticleIds) ? p.readArticleIds : [],
        savedEventIds: Array.isArray(p.savedEventIds) ? p.savedEventIds : [],
        reminderEventIds: Array.isArray(p.reminderEventIds) ? p.reminderEventIds : [],
      };
      return cached;
    }
  } catch {
    // ignore
  }
  cached = { ...DEFAULT_PREFS, clientId: genClientId() };
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(cached));
  } catch {
    // ignore
  }
  return cached;
}

function writePrefs(next: StoxNewsUserPrefs) {
  cached = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  notify();
}

export function useStoxNewsPrefs() {
  const prefs = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readPrefs,
    () => DEFAULT_PREFS
  );

  const toggleInList = (
    key: "watchlist" | "portfolio" | "favouriteSectors" | "marketCapTiers" | "interests" | "savedArticleIds" | "readArticleIds" | "savedEventIds" | "reminderEventIds",
    value: string
  ) => {
    const cur = readPrefs();
    const arr = cur[key] as string[];
    const nextArr = arr.includes(value) ? arr.filter((x) => x !== value) : [value, ...arr];
    writePrefs({ ...cur, [key]: nextArr });
  };

  const markRead = (id: string) => {
    const cur = readPrefs();
    if (cur.readArticleIds.includes(id)) return;
    writePrefs({ ...cur, readArticleIds: [id, ...cur.readArticleIds].slice(0, 100) });
  };

  return { prefs, toggleInList, markRead };
}

export async function trackStoxNewsEvent(type: "view" | "share" | "fundamental", newsId?: string) {
  try {
    await fetch("/api/stoxnews/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, newsId }),
    });
  } catch {
    // non-blocking
  }
}
