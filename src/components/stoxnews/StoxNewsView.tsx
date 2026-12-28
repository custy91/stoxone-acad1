"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  BarChart2,
  Bell,
  BellRing,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  Flame,
  Heart,
  Layers,
  LayoutDashboard,
  Newspaper,
  PieChart,
  RefreshCw,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sunrise,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Zap,
} from "lucide-react";
import {
  MarketBriefing,
  MarketPoll,
  MarketWrappedData,
  RadarEventItem,
  SectorImpactItem,
  StoxNewsArticle,
} from "@/lib/stoxnews/types";
import { useStoxNewsPrefs } from "@/lib/stoxnews/client";
import { NewsAnalysisModal } from "./NewsAnalysisModal";
import { MarketWrappedPanel } from "./MarketWrappedPanel";
import { MarketPulsePanel } from "./MarketPulsePanel";
import { AdminPanel } from "./AdminPanel";

type StoxNewsNav =
  | "overview"
  | "latest"
  | "breaking"
  | "briefing"
  | "sectors"
  | "radar"
  | "wrapped"
  | "pulse"
  | "my-news"
  | "saved"
  | "admin";

interface Props {
  onOpenStoxDna: (symbol: string) => void;
}

const FEED_PAGE_SIZE = 8;

export function StoxNewsView({ onOpenStoxDna }: Props) {
  const [nav, setNav] = useState<StoxNewsNav>("overview");
  const [articles, setArticles] = useState<StoxNewsArticle[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [sectorsList, setSectorsList] = useState<string[]>([]);
  const [sectorImpact, setSectorImpact] = useState<SectorImpactItem[]>([]);
  const [radar, setRadar] = useState<{
    nextTradingSession: string;
    timezone: string;
    events: RadarEventItem[];
  } | null>(null);
  const [briefings, setBriefings] = useState<Record<string, MarketBriefing> | null>(null);
  const [activeBriefingSlot, setActiveBriefingSlot] = useState<
    "morning" | "midday" | "closing" | "evening_radar"
  >("morning");
  const [wrapped, setWrapped] = useState<MarketWrappedData | null>(null);
  const [polls, setPolls] = useState<MarketPoll[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters & Trading Dates
  const [overviewCategory, setOverviewCategory] = useState("ALL");
  const [focusStockSymbol, setFocusStockSymbol] = useState<string | null>(null);
  const [tradingSessions, setTradingSessions] = useState<string[]>([]);
  const [briefingDate, setBriefingDate] = useState("");
  const [sectorDate, setSectorDate] = useState("ALL");
  const [wrappedDate, setWrappedDate] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "important">("latest");
  const [filterCat, setFilterCat] = useState("ALL");
  const [filterSector, setFilterSector] = useState("ALL");
  const [filterSentiment, setFilterSentiment] = useState("ALL");
  const [filterImpact, setFilterImpact] = useState("ALL");
  const [filterDate, setFilterDate] = useState("");
  const [feedPage, setFeedPage] = useState(1);

  // Radar filters
  const [radarRange, setRadarRange] = useState<"tomorrow" | "7days">("tomorrow");
  const [radarSector, setRadarSector] = useState("ALL");
  const [radarWatchlistOnly, setRadarWatchlistOnly] = useState(false);

  // Personalization inputs
  const [newWatchSym, setNewWatchSym] = useState("");
  const [newPortSym, setNewPortSym] = useState("");

  // Active modal article
  const [activeArticle, setActiveArticle] = useState<StoxNewsArticle | null>(null);

  const { prefs, toggleInList, markRead } = useStoxNewsPrefs();

  const loadCoreData = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) setRefreshing(true);
    else setLoadingFeed(true);
    try {
      if (forceRefresh) {
        await fetch("/api/stoxnews/refresh", { method: "POST" });
      }
      const [feedRes, secRes, radRes, pollRes] = await Promise.all([
        fetch("/api/stoxnews/feed?limit=50"),
        fetch("/api/stoxnews/sectors"),
        fetch("/api/stoxnews/radar"),
        fetch("/api/stoxnews/polls"),
      ]);
      if (feedRes.ok) {
        const f = await feedRes.json();
        setArticles(f.items || []);
        setCategories(f.categories || []);
        setSectorsList(f.sectors || []);
      }
      if (secRes.ok) {
        const s = await secRes.json();
        setSectorImpact(s.sectors || []);
        if (Array.isArray(s.recentTradingSessions)) {
          setTradingSessions(s.recentTradingSessions);
        }
      }
      if (radRes.ok) {
        setRadar(await radRes.json());
      }
      if (pollRes.ok) {
        const p = await pollRes.json();
        setPolls(p.polls || []);
      }
    } finally {
      setLoadingFeed(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCoreData(false);
  }, [loadCoreData]);

  // Load briefings & wrapped for selected trading dates
  useEffect(() => {
    if (nav === "briefing" || nav === "overview") {
      const q = briefingDate ? `&date=${encodeURIComponent(briefingDate)}` : "";
      fetch(`/api/stoxnews/briefings?slot=all${q}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.briefings) setBriefings(d.briefings);
          if (Array.isArray(d?.recentTradingSessions)) setTradingSessions(d.recentTradingSessions);
        })
        .catch(() => {});
    }
  }, [nav, briefingDate]);

  useEffect(() => {
    if (nav === "wrapped") {
      const q = wrappedDate ? `?date=${encodeURIComponent(wrappedDate)}` : "";
      fetch(`/api/stoxnews/wrapped${q}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d) setWrapped(d);
        })
        .catch(() => {});
    }
  }, [nav, wrappedDate]);

  useEffect(() => {
    if (nav === "sectors") {
      const q = sectorDate && sectorDate !== "ALL" ? `?date=${encodeURIComponent(sectorDate)}` : "";
      fetch(`/api/stoxnews/sectors${q}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.sectors) setSectorImpact(d.sectors);
        })
        .catch(() => {});
    }
  }, [nav, sectorDate]);

  const filteredArticles = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    let list = [...articles];
    if (nav === "breaking") {
      list = list.filter((a) => a.isBreaking || a.impactScore >= 70);
    }
    if (nav === "saved") {
      list = list.filter((a) => prefs.savedArticleIds.includes(a.id));
    }
    if (filterCat !== "ALL") list = list.filter((a) => a.category === filterCat);
    if (filterSector !== "ALL") list = list.filter((a) => a.sectors.includes(filterSector));
    if (filterSentiment !== "ALL") list = list.filter((a) => a.sentiment === filterSentiment);
    if (filterImpact !== "ALL") list = list.filter((a) => a.impactLevel === filterImpact);
    if (filterDate) {
      list = list.filter((a) => a.publishedAt.slice(0, 10) === filterDate);
    }
    if (q) {
      list = list.filter(
        (a) =>
          a.headline.toLowerCase().includes(q) ||
          a.aiSummary.toLowerCase().includes(q) ||
          a.sectors.some((s) => s.toLowerCase().includes(q)) ||
          a.affectedCompanies.some(
            (c) => c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
          )
      );
    }
    if (sortBy === "important") {
      list.sort((a, b) => b.impactScore - a.impactScore);
    } else {
      list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    }
    return list;
  }, [
    articles,
    nav,
    prefs.savedArticleIds,
    filterCat,
    filterSector,
    filterSentiment,
    filterImpact,
    filterDate,
    searchQ,
    sortBy,
  ]);

  const totalFeedPages = Math.max(1, Math.ceil(filteredArticles.length / FEED_PAGE_SIZE));
  const safeFeedPage = Math.min(feedPage, totalFeedPages);
  const pagedArticles = useMemo(() => {
    const start = (safeFeedPage - 1) * FEED_PAGE_SIZE;
    return filteredArticles.slice(start, start + FEED_PAGE_SIZE);
  }, [filteredArticles, safeFeedPage]);

  // Personalized feed scoring
  const personalizedArticles = useMemo(() => {
    return [...articles]
      .map((a) => {
        let priority = 0;
        const hitsWatch = a.affectedCompanies.some((c) => prefs.watchlist.includes(c.symbol));
        const hitsPort = a.affectedCompanies.some((c) => prefs.portfolio.includes(c.symbol));
        const hitsSector = a.sectors.some((s) => prefs.favouriteSectors.includes(s));
        const hitsCap = a.affectedCompanies.some((c) =>
          prefs.marketCapTiers.includes(c.marketCapTier)
        );
        if (hitsWatch) priority += 40;
        if (hitsPort) priority += 30;
        if (hitsSector) priority += 20;
        if (hitsCap) priority += 10;
        if (a.impactScore >= 70) priority += 15;
        return { article: a, priority, hitsWatch, hitsPort, hitsSector };
      })
      .sort((a, b) => b.priority - a.priority || b.article.impactScore - a.article.impactScore);
  }, [articles, prefs]);

  const openArticle = (a: StoxNewsArticle) => {
    markRead(a.id);
    setActiveArticle(a);
  };

  const renderNewsCard = (a: StoxNewsArticle, badgeNote?: string) => {
    const isSaved = prefs.savedArticleIds.includes(a.id);
    const isRead = prefs.readArticleIds.includes(a.id);
    const sentCls =
      a.sentiment === "Bullish"
        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
        : a.sentiment === "Bearish"
        ? "bg-rose-50 text-rose-700 border-rose-200"
        : a.sentiment === "Mixed"
        ? "bg-amber-50 text-amber-800 border-amber-200"
        : "bg-slate-100 text-slate-700 border-slate-200";
    const impCls =
      a.impactLevel === "High"
        ? "bg-rose-50 text-rose-700 border-rose-200"
        : a.impactLevel === "Medium"
        ? "bg-amber-50 text-amber-800 border-amber-200"
        : "bg-slate-100 text-slate-600 border-slate-200";

    return (
      <article
        key={a.id}
        className={`flex flex-col gap-3 rounded-2xl border bg-[var(--surface)] p-4 transition-all hover:border-[var(--brand)] ${
          isRead ? "border-[var(--border)] opacity-90" : "border-[var(--border-strong)]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            {a.isBreaking && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 font-bold text-white">
                <Zap className="size-3" />
                Breaking
              </span>
            )}
            <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 font-bold text-[var(--brand)]">
              {a.category}
            </span>
            {a.sectors.slice(0, 2).map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-medium text-[var(--fg-secondary)]"
              >
                {s}
              </span>
            ))}
            {badgeNote && (
              <span className="rounded-full bg-sky-50 px-2 py-0.5 font-bold text-sky-700">
                {badgeNote}
              </span>
            )}
          </div>

          <span className="text-[var(--fg-muted)]">
            {new Date(a.publishedAt).toLocaleString("en-IN", {
              day: "2-digit",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Kolkata",
            })}{" "}
            IST
          </span>
        </div>

        <div>
          <h3
            onClick={() => openArticle(a)}
            className="cursor-pointer text-base font-bold leading-snug text-[var(--fg)] hover:text-[var(--brand)]"
          >
            {a.headline}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
            {a.description || a.aiSummary}
          </p>
        </div>

        {/* Affected Tickers */}
        {a.affectedCompanies.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {a.affectedCompanies.map((c) => (
              <button
                key={c.symbol}
                type="button"
                onClick={() => onOpenStoxDna(c.symbol)}
                title={`Open ${c.name} in StoxDNA`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1 text-[11px] font-bold text-[var(--fg)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                <span>{c.symbol}</span>
                <span className="font-normal text-[var(--fg-muted)]">· {c.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        )}

        {/* Sentiment & Source + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className={`rounded-full border px-2.5 py-0.5 font-bold ${sentCls}`}>
              {a.sentiment}
            </span>
            <span className="text-[var(--fg-muted)]">via {a.source}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={a.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]"
            >
              Source <ExternalLink className="size-3" />
            </a>
            <button
              type="button"
              onClick={() => toggleInList("savedArticleIds", a.id)}
              aria-label="Save article"
              className="rounded-lg border border-[var(--border)] p-1.5 text-[var(--fg-muted)] hover:text-[var(--brand)]"
            >
              {isSaved ? (
                <BookmarkCheck className="size-3.5 text-[var(--brand)]" />
              ) : (
                <Bookmark className="size-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openArticle(a)}
              className="rounded-full bg-[var(--brand)] px-3.5 py-1 text-xs font-bold text-white hover:brightness-95"
            >
              Read Full News
            </button>
          </div>
        </div>
      </article>
    );
  };

  const navItems: { id: StoxNewsNav; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="size-4" /> },
    { id: "latest", label: "Latest News", icon: <Newspaper className="size-4" /> },
    { id: "breaking", label: "Breaking News", icon: <Flame className="size-4" /> },
    { id: "briefing", label: "Market Briefing", icon: <Sunrise className="size-4" /> },
    { id: "sectors", label: "Sector Impact", icon: <PieChart className="size-4" /> },
    { id: "radar", label: "Tomorrow's Radar", icon: <Compass className="size-4" /> },
    { id: "wrapped", label: "Market Wrapped", icon: <Sparkles className="size-4" /> },
    { id: "pulse", label: "Market Pulse", icon: <BarChart2 className="size-4" /> },
    { id: "my-news", label: "My News", icon: <Heart className="size-4" /> },
    { id: "saved", label: "Saved Articles", icon: <Bookmark className="size-4" /> },
    { id: "admin", label: "Admin Panel", icon: <Shield className="size-4" /> },
  ];

  const primaryPoll = polls[0];
  const primaryPollTotal = primaryPoll
    ? primaryPoll.options.reduce((s, o) => s + o.votes, 0)
    : 0;

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 pb-24 sm:px-6 lg:pb-10">
      {/* Top StoxNews Intelligence Banner */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[var(--brand)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              StoxNews AI
            </span>
            <span className="text-xs font-medium text-[var(--fg-muted)]">
              Indian Stock Market Intelligence &amp; Daily Discovery
            </span>
          </div>
          <h1 className="mt-1 text-lg font-bold text-[var(--fg)] sm:text-xl">
            Don&apos;t just read the news. Understand its impact on businesses.
          </h1>
        </div>

        <button
          type="button"
          onClick={() => loadCoreData(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)] disabled:opacity-50"
        >
          <RefreshCw className={`size-3.5 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing Live Feeds..." : "Refresh Live News"}
        </button>
      </div>

      {/* Mobile Horizontal Nav Pills */}
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
        {navItems.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => setNav(it.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
              nav === it.id
                ? "bg-[var(--brand)] text-white"
                : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)]"
            }`}
          >
            {it.icon}
            {it.label}
          </button>
        ))}
      </div>

      {/* Desktop 3-Column Layout: Left Sidebar | Main Feed | Right Market Pulse & Stocks in Focus */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr_280px]">
        {/* Left Navigation Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 flex flex-col gap-1 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-2.5">
            {navItems.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  setNav(it.id);
                  setFeedPage(1);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  nav === it.id
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                }`}
              >
                {it.icon}
                <span>{it.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Center Workspace */}
        <main className="flex min-w-0 flex-col gap-5">
          {loadingFeed ? (
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--fg-muted)]">
              Collecting &amp; analyzing live Indian stock market news...
            </div>
          ) : (
            <>
              {/* STOCKS IN FOCUS DRILLDOWN (Shows Stock News & Impact without redirecting to StoxDNA) */}
              {focusStockSymbol && (
                <section className="flex flex-col gap-3 rounded-2xl border-2 border-[var(--brand)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand)]">
                        Stocks in Focus · News &amp; Business Impact
                      </span>
                      <h2 className="text-lg font-bold text-[var(--fg)]">
                        {focusStockSymbol} — Related News &amp; Impact Assessment
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFocusStockSymbol(null)}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)]"
                    >
                      Close &times;
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {(() => {
                      const symLower = focusStockSymbol.toLowerCase();
                      const matched = articles.filter(
                        (a) =>
                          a.affectedCompanies.some((c) => c.symbol === focusStockSymbol) ||
                          a.headline.toLowerCase().includes(symLower)
                      );
                      if (matched.length === 0) {
                        return (
                          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-xs text-[var(--fg-muted)]">
                            No recent articles matched {focusStockSymbol}. Try clicking Refresh Live News.
                          </div>
                        );
                      }
                      return matched.map((a) => {
                        const comp = a.affectedCompanies.find((c) => c.symbol === focusStockSymbol);
                        return (
                          <div
                            key={a.id}
                            className="flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="font-bold text-[var(--brand)]">
                                {a.category} · Impact {a.impactScore}/100 ({a.impactLevel})
                              </span>
                              {comp && (
                                <span
                                  className={`rounded-full px-2 py-0.5 font-bold ${
                                    comp.impactDirection === "Positive"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : comp.impactDirection === "Negative"
                                      ? "bg-rose-100 text-rose-800"
                                      : "bg-slate-200 text-slate-800"
                                  }`}
                                >
                                  {comp.impactDirection} Impact ({comp.exposureType})
                                </span>
                              )}
                            </div>
                            <h3 className="text-sm font-bold text-[var(--fg)]">{a.headline}</h3>
                            <p className="text-xs text-[var(--fg-secondary)]">
                              {a.description || a.aiSummary}
                            </p>
                            {comp && (
                              <p className="text-xs text-[var(--fg-secondary)]">
                                <strong>Impact on {focusStockSymbol}:</strong> {comp.reason}
                              </p>
                            )}
                            <div className="flex items-center justify-between pt-1 text-xs">
                              <span className="text-[var(--fg-muted)]">{a.source}</span>
                              <button
                                type="button"
                                onClick={() => openArticle(a)}
                                className="rounded-full bg-[var(--brand)] px-3 py-1 text-[11px] font-bold text-white"
                              >
                                Read Full Analysis
                              </button>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </section>
              )}

              {/* OVERVIEW */}
              {nav === "overview" && (
                <div className="flex flex-col gap-5">
                  {/* Daily 5-Question Intelligence Strip */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                      <div className="text-[11px] font-bold uppercase text-[var(--brand)]">
                        High-Impact Stories
                      </div>
                      <div className="num mt-1 text-2xl font-bold text-[var(--fg)]">
                        {articles.filter((a) => a.impactLevel === "High").length}
                      </div>
                      <div className="text-xs text-[var(--fg-muted)]">
                        Scored &ge; 70/100 materiality
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                      <div className="text-[11px] font-bold uppercase text-[var(--brand)]">
                        Next Trading Session
                      </div>
                      <div className="num mt-1 text-2xl font-bold text-[var(--fg)]">
                        {radar?.nextTradingSession || "—"}
                      </div>
                      <div className="text-xs text-[var(--fg-muted)]">
                        {radar?.events.filter((e) => e.eventDate === radar.nextTradingSession).length || 0} scheduled radar events
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                      <div className="text-[11px] font-bold uppercase text-[var(--brand)]">
                        News Sentiment Ratio
                      </div>
                      <div className="num mt-1 text-2xl font-bold text-emerald-700">
                        {articles.filter((a) => a.sentiment === "Bullish").length} Bull /{" "}
                        <span className="text-rose-600">
                          {articles.filter((a) => a.sentiment === "Bearish").length} Bear
                        </span>
                      </div>
                      <div className="text-xs text-[var(--fg-muted)]">
                        Across {articles.length} deduplicated stories
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[var(--fg)]">
                      Top Intelligence Briefings Today
                    </h2>
                    <button
                      type="button"
                      onClick={() => setNav("latest")}
                      className="text-xs font-bold text-[var(--brand)] hover:underline"
                    >
                      View full feed &rarr;
                    </button>
                  </div>

                  {/* Overview Category Filters */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      "ALL",
                      "F&O News",
                      "RBI & SEBI Updates",
                      "Results & Earnings",
                      "Corporate Announcements",
                      "IPO News",
                      "Bulk & Block Deals",
                      "Defence",
                      "Banking & Finance",
                    ].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setOverviewCategory(cat)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          overviewCategory === cat
                            ? "bg-[var(--brand)] text-white"
                            : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--brand)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {cat === "ALL" ? "All Categories" : cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3">
                    {(() => {
                      const ovList =
                        overviewCategory === "ALL"
                          ? articles
                          : articles.filter((a) => a.category === overviewCategory);
                      if (ovList.length === 0) {
                        return (
                          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--fg-muted)]">
                            No recent stories found in <strong>{overviewCategory}</strong>. Try another category or click Refresh Live News.
                          </div>
                        );
                      }
                      return ovList.slice(0, 6).map((a) => renderNewsCard(a));
                    })()}
                  </div>
                </div>
              )}

              {/* LATEST / BREAKING / SAVED NEWS FEED */}
              {(nav === "latest" || nav === "breaking" || nav === "saved") && (
                <div className="flex flex-col gap-4">
                  {/* Search & Filters */}
                  <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative min-w-[200px] flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
                        <input
                          type="text"
                          value={searchQ}
                          onChange={(e) => {
                            setSearchQ(e.target.value);
                            setFeedPage(1);
                          }}
                          placeholder="Search company, NSE ticker, sector, or keyword..."
                          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] py-2 pr-3 pl-8 text-xs text-[var(--fg)] focus:border-[var(--brand)] focus:outline-none"
                        />
                      </div>

                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as "latest" | "important")}
                        className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="latest">Sort: Latest</option>
                        <option value="important">Sort: Most Important (Impact)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                      <select
                        value={filterCat}
                        onChange={(e) => {
                          setFilterCat(e.target.value);
                          setFeedPage(1);
                        }}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                      >
                        <option value="ALL">All Categories</option>
                        {categories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>

                      <select
                        value={filterSector}
                        onChange={(e) => {
                          setFilterSector(e.target.value);
                          setFeedPage(1);
                        }}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                      >
                        <option value="ALL">All Sectors</option>
                        {sectorsList.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      <select
                        value={filterSentiment}
                        onChange={(e) => {
                          setFilterSentiment(e.target.value);
                          setFeedPage(1);
                        }}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                      >
                        <option value="ALL">All Sentiment</option>
                        <option value="Bullish">Bullish</option>
                        <option value="Bearish">Bearish</option>
                        <option value="Neutral">Neutral</option>
                        <option value="Mixed">Mixed</option>
                      </select>

                      <select
                        value={filterImpact}
                        onChange={(e) => {
                          setFilterImpact(e.target.value);
                          setFeedPage(1);
                        }}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                      >
                        <option value="ALL">All Impact</option>
                        <option value="High">High Impact</option>
                        <option value="Medium">Medium Impact</option>
                        <option value="Low">Low Impact</option>
                      </select>

                      <input
                        type="date"
                        value={filterDate}
                        onChange={(e) => {
                          setFilterDate(e.target.value);
                          setFeedPage(1);
                        }}
                        aria-label="Filter by date"
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>

                  {pagedArticles.length === 0 ? (
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--fg-muted)]">
                      {nav === "saved"
                        ? "You haven't saved any articles yet. Click the bookmark icon on any news card to save it here."
                        : "No news articles match your current filters."}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {pagedArticles.map((a) => renderNewsCard(a))}
                    </div>
                  )}

                  {/* Pagination */}
                  {totalFeedPages > 1 && (
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs">
                      <span className="text-[var(--fg-muted)]">
                        Page <strong>{safeFeedPage}</strong> of <strong>{totalFeedPages}</strong> ({filteredArticles.length} items)
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={safeFeedPage <= 1}
                          onClick={() => setFeedPage((p) => Math.max(1, p - 1))}
                          className="rounded-lg border border-[var(--border-strong)] px-3 py-1 font-semibold disabled:opacity-40"
                        >
                          Prev
                        </button>
                        <button
                          type="button"
                          disabled={safeFeedPage >= totalFeedPages}
                          onClick={() => setFeedPage((p) => Math.min(totalFeedPages, p + 1))}
                          className="rounded-lg border border-[var(--border-strong)] px-3 py-1 font-semibold disabled:opacity-40"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MARKET BRIEFING (8:30, 12:30, 16:00, 18:00 IST — Trading Days Only) */}
              {nav === "briefing" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          { id: "morning", label: "8:30 AM · Morning Briefing" },
                          { id: "midday", label: "12:30 PM · Midday Pulse" },
                          { id: "closing", label: "4:00 PM · Closing Bell" },
                          { id: "evening_radar", label: "6:00 PM · Evening Radar" },
                        ] as const
                      ).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActiveBriefingSlot(s.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                            activeBriefingSlot === s.id
                              ? "bg-[var(--brand)] text-white"
                              : "bg-[var(--surface-2)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    {tradingSessions.length > 0 && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="size-3.5 text-[var(--brand)]" />
                        <select
                          value={briefingDate || briefings?.[activeBriefingSlot]?.date || tradingSessions[0]}
                          onChange={(e) => setBriefingDate(e.target.value)}
                          aria-label="Filter briefing by trading date"
                          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--fg)]"
                        >
                          {tradingSessions.map((d) => (
                            <option key={d} value={d}>
                              Trading Day: {d}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {!briefings?.[activeBriefingSlot] ? (
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--fg-muted)]">
                      Generating Asia/Kolkata scheduled briefing...
                    </div>
                  ) : (
                    (() => {
                      const b = briefings[activeBriefingSlot];
                      return (
                        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                            <div>
                              <span className="text-xs font-bold uppercase text-[var(--brand)]">
                                {b.scheduleTime} · {b.date}
                              </span>
                              <h2 className="text-lg font-bold text-[var(--fg)]">{b.title}</h2>
                            </div>
                            <span className="rounded-full bg-[var(--surface-2)] px-3 py-1 text-[11px] font-semibold text-[var(--fg-muted)]">
                              Next Session Radar Events: {b.nextSessionEventsCount}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                            {b.indices.map((idx) => (
                              <div
                                key={idx.symbol}
                                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5 text-xs"
                              >
                                <div className="text-[11px] text-[var(--fg-muted)]">{idx.name}</div>
                                <div className="num font-bold text-[var(--fg)]">
                                  {idx.price !== null ? idx.price.toLocaleString("en-IN") : "N/A"}
                                </div>
                                {idx.changePct !== null && (
                                  <div
                                    className={`num font-bold ${
                                      idx.changePct >= 0 ? "text-emerald-600" : "text-rose-600"
                                    }`}
                                  >
                                    {idx.changePct >= 0 ? "+" : ""}
                                    {idx.changePct.toFixed(2)}%
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          <div>
                            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                              Key Developments
                            </h3>
                            <ul className="flex flex-col gap-2">
                              {b.keyDevelopments.map((kd) => (
                                <li
                                  key={kd.id}
                                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-xs"
                                >
                                  <span className="font-semibold text-[var(--fg)]">{kd.headline}</span>
                                  <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--brand)]">
                                    Impact {kd.impactScore} · {kd.sentiment}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {b.stocksInFocus.length > 0 && (
                            <div>
                              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                                Stocks in Focus
                              </h3>
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {b.stocksInFocus.map((sf, i) => (
                                  <button
                                    key={`${sf.symbol}-${i}`}
                                    type="button"
                                    onClick={() => onOpenStoxDna(sf.symbol)}
                                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-left hover:border-[var(--brand)]"
                                  >
                                    <div className="flex items-center justify-between text-xs font-bold">
                                      <span className="text-[var(--brand)]">{sf.symbol}</span>
                                      <span>{sf.sentiment}</span>
                                    </div>
                                    <div className="mt-1 line-clamp-1 text-[11px] text-[var(--fg-secondary)]">
                                      {sf.reason}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()
                  )}
                </div>
              )}

              {/* SECTOR IMPACT TRACKER */}
              {nav === "sectors" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                    <div>
                      <h2 className="text-base font-bold text-[var(--fg)]">
                        Sector Impact Tracker &amp; Sentiment Heatmap
                      </h2>
                      <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                        Based on classified trading-day news across 19 Indian sectors (distinct from actual sector price returns). Click any sector to filter news.
                      </p>
                    </div>
                    {tradingSessions.length > 0 && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="size-3.5 text-[var(--brand)]" />
                        <select
                          value={sectorDate}
                          onChange={(e) => setSectorDate(e.target.value)}
                          aria-label="Filter sector impact by trading date"
                          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--fg)]"
                        >
                          <option value="ALL">All Recent Trading Days</option>
                          {tradingSessions.map((d) => (
                            <option key={d} value={d}>
                              Trading Day: {d}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {sectorImpact.map((sec) => {
                      const heatCls =
                        sec.overallSentiment === "Bullish"
                          ? "border-emerald-300 bg-emerald-50/40"
                          : sec.overallSentiment === "Bearish"
                          ? "border-rose-300 bg-rose-50/40"
                          : "border-[var(--border-strong)] bg-[var(--surface)]";
                      const total = Math.max(1, sec.newsCount);
                      const bullW = Math.round((sec.positiveCount / total) * 100);
                      const bearW = Math.round((sec.negativeCount / total) * 100);
                      return (
                        <button
                          key={sec.sector}
                          type="button"
                          onClick={() => {
                            setFilterSector(sec.sector);
                            setNav("latest");
                          }}
                          className={`flex flex-col justify-between gap-2.5 rounded-2xl border p-4 text-left transition-all hover:shadow-sm ${heatCls}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[var(--fg)]">{sec.sector}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                sec.overallSentiment === "Bullish"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : sec.overallSentiment === "Bearish"
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {sec.overallSentiment}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-xs text-[var(--fg-secondary)]">
                            <span>News: <strong>{sec.newsCount}</strong></span>
                            <span>Avg Impact: <strong>{sec.avgImpactScore}/100</strong></span>
                          </div>

                          {/* Bullish vs Bearish Distribution Bar */}
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                            <div className="flex h-full">
                              <div className="bg-emerald-500" style={{ width: `${bullW}%` }} />
                              <div className="bg-rose-500" style={{ width: `${bearW}%` }} />
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
                            <span>+{sec.positiveCount} Bull / -{sec.negativeCount} Bear / {sec.neutralCount} Neu</span>
                          </div>

                          {sec.affectedCompanies.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {sec.affectedCompanies.slice(0, 4).map((sym) => (
                                <span
                                  key={sym}
                                  className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-bold text-[var(--fg)]"
                                >
                                  {sym}
                                </span>
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TOMORROW'S MARKET RADAR */}
              {nav === "radar" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                    <div>
                      <span className="text-xs font-bold uppercase text-[var(--brand)]">
                        Next NSE Trading Session: {radar?.nextTradingSession || "—"} (IST)
                      </span>
                      <h2 className="text-lg font-bold text-[var(--fg)]">Tomorrow&apos;s Market Radar</h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setRadarRange("tomorrow")}
                        className={`rounded-full px-3 py-1 font-bold ${
                          radarRange === "tomorrow"
                            ? "bg-[var(--brand)] text-white"
                            : "bg-[var(--surface-2)] text-[var(--fg-secondary)]"
                        }`}
                      >
                        Next Session
                      </button>
                      <button
                        type="button"
                        onClick={() => setRadarRange("7days")}
                        className={`rounded-full px-3 py-1 font-bold ${
                          radarRange === "7days"
                            ? "bg-[var(--brand)] text-white"
                            : "bg-[var(--surface-2)] text-[var(--fg-secondary)]"
                        }`}
                      >
                        Next 7 Days
                      </button>
                      <button
                        type="button"
                        onClick={() => setRadarWatchlistOnly((v) => !v)}
                        className={`rounded-full border px-3 py-1 font-bold ${
                          radarWatchlistOnly
                            ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                            : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)]"
                        }`}
                      >
                        Watchlist Only
                      </button>
                      <select
                        value={radarSector}
                        onChange={(e) => setRadarSector(e.target.value)}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1"
                      >
                        <option value="ALL">All Sectors</option>
                        {sectorsList.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {(radar?.events || [])
                      .filter((ev) => {
                        if (radarRange === "tomorrow" && ev.eventDate !== radar?.nextTradingSession) {
                          return false;
                        }
                        if (radarSector !== "ALL" && ev.sector !== radarSector) return false;
                        if (
                          radarWatchlistOnly &&
                          (!ev.nseSymbol || !prefs.watchlist.includes(ev.nseSymbol))
                        ) {
                          return false;
                        }
                        return true;
                      })
                      .map((ev) => {
                        const isSaved = prefs.savedEventIds.includes(ev.id);
                        const hasRem = prefs.reminderEventIds.includes(ev.id);
                        return (
                          <div
                            key={ev.id}
                            className="flex flex-col gap-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 font-bold text-[var(--brand)]">
                                  {ev.category}
                                </span>
                                {ev.nseSymbol && (
                                  <span className="rounded bg-[var(--fg)] px-2 py-0.5 font-bold text-white">
                                    {ev.nseSymbol}
                                  </span>
                                )}
                                <span className="font-semibold text-[var(--fg-muted)]">{ev.sector}</span>
                              </div>
                              <span className="font-bold text-[var(--fg)]">
                                {ev.eventDate} · {ev.eventTime}
                              </span>
                            </div>

                            <h3 className="text-sm font-bold text-[var(--fg)]">{ev.title}</h3>
                            <p className="text-xs text-[var(--fg-secondary)]">{ev.investorRelevance}</p>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-xs">
                              <a
                                href={ev.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[var(--brand)] hover:underline"
                              >
                                {ev.source} <ExternalLink className="size-3" />
                              </a>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleInList("savedEventIds", ev.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-semibold"
                                >
                                  {isSaved ? (
                                    <BookmarkCheck className="size-3.5 text-[var(--brand)]" />
                                  ) : (
                                    <Bookmark className="size-3.5" />
                                  )}
                                  {isSaved ? "Saved" : "Save"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleInList("reminderEventIds", ev.id)}
                                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                                    hasRem
                                      ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                                      : "border-[var(--border-strong)]"
                                  }`}
                                >
                                  {hasRem ? <BellRing className="size-3.5" /> : <Bell className="size-3.5" />}
                                  {hasRem ? "Reminder Set" : "Remind Me"}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* MARKET WRAPPED */}
              {nav === "wrapped" && (
                <MarketWrappedPanel
                  data={wrapped}
                  loading={!wrapped}
                  selectedDate={wrappedDate}
                  onDateChange={(d) => setWrappedDate(d)}
                />
              )}

              {/* MARKET PULSE */}
              {nav === "pulse" && (
                <MarketPulsePanel
                  polls={polls}
                  clientId={prefs.clientId}
                  onVoteSuccess={(updated) =>
                    setPolls((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
                  }
                />
              )}

              {/* MY NEWS (PERSONALIZED) */}
              {nav === "my-news" && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
                    <div>
                      <h2 className="text-base font-bold text-[var(--fg)]">
                        Personalize Your StoxNews Intelligence Feed
                      </h2>
                      <p className="text-xs text-[var(--fg-muted)]">
                        News is automatically prioritized by Watchlist &rarr; Portfolio &rarr; Favourite Sectors &rarr; High-Impact Stories
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <div className="mb-1.5 text-xs font-bold text-[var(--fg)]">Watchlist Stocks</div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={newWatchSym}
                            onChange={(e) => setNewWatchSym(e.target.value.toUpperCase())}
                            placeholder="Add NSE symbol (e.g. HAL)"
                            className="flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newWatchSym.trim()) return;
                              toggleInList("watchlist", newWatchSym.trim());
                              setNewWatchSym("");
                            }}
                            className="rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Add
                          </button>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {prefs.watchlist.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggleInList("watchlist", s)}
                              className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--brand)]"
                            >
                              {s} &times;
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="mb-1.5 text-xs font-bold text-[var(--fg)]">Portfolio Holdings</div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={newPortSym}
                            onChange={(e) => setNewPortSym(e.target.value.toUpperCase())}
                            placeholder="Add holding (e.g. TCS)"
                            className="flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newPortSym.trim()) return;
                              toggleInList("portfolio", newPortSym.trim());
                              setNewPortSym("");
                            }}
                            className="rounded-lg bg-[var(--fg)] px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Add
                          </button>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {prefs.portfolio.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggleInList("portfolio", s)}
                              className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-800"
                            >
                              {s} &times;
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 text-xs font-bold text-[var(--fg)]">Favourite Sectors</div>
                      <div className="flex flex-wrap gap-1.5">
                        {sectorsList.slice(0, 12).map((sec) => {
                          const on = prefs.favouriteSectors.includes(sec);
                          return (
                            <button
                              key={sec}
                              type="button"
                              onClick={() => toggleInList("favouriteSectors", sec)}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                on
                                  ? "bg-[var(--brand)] text-white"
                                  : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)]"
                              }`}
                            >
                              {sec}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {personalizedArticles.slice(0, 12).map(({ article, hitsWatch, hitsPort, hitsSector }) =>
                      renderNewsCard(
                        article,
                        hitsWatch
                          ? "Watchlist Match"
                          : hitsPort
                          ? "Portfolio Match"
                          : hitsSector
                          ? "Followed Sector"
                          : undefined
                      )
                    )}
                  </div>
                </div>
              )}

              {/* ADMIN PANEL */}
              {nav === "admin" && <AdminPanel onDataChanged={() => loadCoreData(false)} />}
            </>
          )}
        </main>

        {/* Right Sidebar: Market Pulse Quick Vote & Stocks in Focus */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 flex flex-col gap-4">
            {/* Market Pulse Quick Widget */}
            {primaryPoll && (
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                    Market Pulse
                  </span>
                  <button
                    type="button"
                    onClick={() => setNav("pulse")}
                    className="text-[11px] font-semibold text-[var(--brand)] hover:underline"
                  >
                    All Polls
                  </button>
                </div>
                <p className="mt-1.5 text-xs font-bold text-[var(--fg)]">{primaryPoll.question}</p>
                <div className="mt-3 flex flex-col gap-1.5">
                  {primaryPoll.options.map((opt) => {
                    const pct = primaryPollTotal
                      ? Math.round((opt.votes / primaryPollTotal) * 100)
                      : 0;
                    const voted = primaryPoll.voters?.[prefs.clientId] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={!!primaryPoll.voters?.[prefs.clientId]}
                        onClick={async () => {
                          const res = await fetch("/api/stoxnews/polls/vote", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              pollId: primaryPoll.id,
                              optionId: opt.id,
                              clientId: prefs.clientId,
                            }),
                          });
                          if (res.ok) {
                            const d = await res.json();
                            if (d.poll) {
                              setPolls((prev) =>
                                prev.map((p) => (p.id === d.poll.id ? d.poll : p))
                              );
                            }
                          }
                        }}
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                          voted
                            ? "border-[var(--brand)] bg-[var(--brand-soft)] font-bold"
                            : "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--brand)]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="num font-semibold">{pct}%</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 text-[10px] text-[var(--fg-muted)]">
                  {primaryPollTotal} participants · Community opinion only
                </div>
              </div>
            )}

            {/* Stocks in Focus */}
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                  Stocks in Focus
                </span>
                <span className="text-[10px] text-[var(--fg-muted)]">From News</span>
              </div>
              <div className="flex flex-col gap-2">
                {articles
                  .flatMap((a) =>
                    a.affectedCompanies.map((c) => ({
                      symbol: c.symbol,
                      name: c.name,
                      sentiment: a.sentiment,
                      score: a.impactScore,
                    }))
                  )
                  .filter(
                    (item, idx, arr) => arr.findIndex((x) => x.symbol === item.symbol) === idx
                  )
                  .slice(0, 7)
                  .map((s) => (
                    <button
                      key={s.symbol}
                      type="button"
                      onClick={() => {
                        setFocusStockSymbol(s.symbol);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                        focusStockSymbol === s.symbol
                          ? "border-[var(--brand)] bg-[var(--brand-soft)]"
                          : "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--brand)]"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-[var(--fg)]">{s.symbol}</div>
                        <div className="max-w-[135px] truncate text-[10px] text-[var(--fg-muted)]">
                          {s.name}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          s.sentiment === "Bullish"
                            ? "bg-emerald-50 text-emerald-700"
                            : s.sentiment === "Bearish"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {s.score}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="StoxNews Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[var(--border-strong)] bg-white/95 py-2 backdrop-blur-md lg:hidden"
      >
        {(
          [
            { id: "overview", label: "Overview", icon: <LayoutDashboard className="size-4" /> },
            { id: "latest", label: "Feed", icon: <Newspaper className="size-4" /> },
            { id: "radar", label: "Radar", icon: <Compass className="size-4" /> },
            { id: "pulse", label: "Pulse", icon: <BarChart2 className="size-4" /> },
            { id: "my-news", label: "My News", icon: <Heart className="size-4" /> },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setNav(m.id)}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
              nav === m.id ? "text-[var(--brand)]" : "text-[var(--fg-muted)]"
            }`}
          >
            {m.icon}
            {m.label}
          </button>
        ))}
      </nav>

      {/* News Impact + News vs Fundamentals Modal */}
      {activeArticle && (
        <NewsAnalysisModal
          article={activeArticle}
          relatedArticles={articles.filter(
            (x) =>
              x.id !== activeArticle.id &&
              (x.category === activeArticle.category ||
                x.sectors.some((s) => activeArticle.sectors.includes(s)) ||
                x.affectedCompanies.some((c) =>
                  activeArticle.affectedCompanies.some((ac) => ac.symbol === c.symbol)
                ))
          )}
          isSaved={prefs.savedArticleIds.includes(activeArticle.id)}
          watchlist={prefs.watchlist}
          onToggleSave={(id) => toggleInList("savedArticleIds", id)}
          onToggleWatchlist={(sym) => toggleInList("watchlist", sym)}
          onSelectArticle={(a) => openArticle(a)}
          onExploreStoxDna={(sym) => {
            setActiveArticle(null);
            onOpenStoxDna(sym);
          }}
          onClose={() => setActiveArticle(null)}
        />
      )}
    </div>
  );
}
