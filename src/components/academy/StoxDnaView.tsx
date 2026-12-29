"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Building2,
  CheckCircle2,
  Dna,
  ExternalLink,
  Flame,
  History,
  Loader2,
  Newspaper,
  Search,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  getRecentStockEntries,
  RecentStockEntry,
  saveRecentStockEntry,
  STOXDNA_STOCKS,
  StoxDnaCategory,
  StoxDnaStock,
} from "@/lib/academy/stoxdna-data";

interface SearchHit {
  symbol: string;
  yahooSymbol?: string;
  name: string;
  exchange: string;
  sector: string;
}

interface LiveStockData {
  symbol: string;
  name: string;
  sector: string;
  board: string;
  price: number;
  dayChangePct: number;
  mcapCr: number;
  highLow?: string;
  ratingScore: number;
  ratingGrade: string;
  ratingLabel: string;
  sourceAttribution: string;
  businessOverview: string;
  moat?: string;
  pros?: string[];
  cons?: string[];
  ratios: {
    pe: number;
    pb: number;
    evEbitda?: number;
    peg?: number;
    roePct: number;
    rocePct: number;
    roaPct?: number;
    debtToEquity?: number;
    currentRatio?: number;
    interestCoverage?: number;
    cfoCr?: number;
    fcfCr?: number;
    dividendYieldPct: number;
    faceValue?: number;
    bookValue?: number;
  };
  growth: {
    salesCagr3Y: number | null;
    patCagr3Y: number | null;
    salesCagr5Y: number | null;
    patCagr5Y: number | null;
    salesYoy?: number | null;
    patYoy?: number | null;
  };
  shareholding: {
    promoters: number;
    fii: number;
    dii: number;
    public: number;
    pledgedPct?: number;
  };
  history: {
    year: string;
    revenueCr: number;
    ebitdaCr: number;
    patCr: number;
    opmPct: number;
    rocePct?: number;
    cfoCr?: number;
  }[];
  balanceSheetHistory?: {
    year: string;
    equityCap: number;
    reserves: number;
    borrowings: number;
    otherLiab: number;
    totalLiab?: number;
    fixedAssets?: number;
    cwip?: number;
    investments?: number;
    otherAssets?: number;
    totalAssets: number;
  }[];
  cashFlowHistory?: {
    year: string;
    cfo: number;
    cfi: number;
    cff: number;
    netCf: number;
  }[];
  peers?: StoxDnaStock["peers"];
  filings?: {
    title: string;
    category: string;
    link: string;
  }[];
  news: {
    title: string;
    category: string;
    source: string;
    date: string;
    link?: string;
  }[];
  aiAnalysis: {
    summary: string;
    pillars: { label: string; score: number; note: string }[];
    bullCase: string[];
    bearCase: string[];
    redFlags?: string[];
  };
}

interface Props {
  initialSymbol?: string;
  onSelectSymbol?: (symbol: string | null) => void;
  onBack: () => void;
  onOpenMarketTalks: () => void;
  onOpenGlossary: () => void;
}

function RatingBadge({ score, grade }: { score: number; grade: string }) {
  const color =
    score >= 85
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : score >= 75
      ? "bg-sky-100 text-sky-800 border-sky-300"
      : "bg-amber-100 text-amber-800 border-amber-300";

  return (
    <span className={`num inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${color}`}>
      {score}/100 · {grade}
    </span>
  );
}

function StockMiniCard({
  stock,
  onSelect,
}: {
  stock: RecentStockEntry;
  onSelect: (symbol: string) => void;
}) {
  const isUp = stock.dayChangePct >= 0;
  return (
    <button
      type="button"
      onClick={() => onSelect(stock.symbol)}
      className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-[var(--fg)]">{stock.symbol}</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                stock.board.includes("SME")
                  ? "bg-amber-100 text-amber-800"
                  : "bg-[var(--surface-2)] text-[var(--fg-muted)]"
              }`}
            >
              {stock.board.includes("SME") ? "NSE SME" : "NSE"}
            </span>
          </div>
          <div className="mt-0.5 line-clamp-1 text-xs text-[var(--fg-secondary)]">{stock.name}</div>
        </div>
        <RatingBadge score={stock.ratingScore} grade={stock.ratingGrade} />
      </div>

      <div className="flex items-baseline justify-between border-t border-[var(--border)] pt-2.5">
        <span className="num text-base font-bold text-[var(--fg)]">
          ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </span>
        <span
          className={`num inline-flex items-center gap-0.5 text-xs font-bold ${
            isUp ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {isUp ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
          {isUp ? "+" : ""}
          {stock.dayChangePct.toFixed(2)}%
        </span>
      </div>
    </button>
  );
}

export function StoxDnaView({
  initialSymbol,
  onSelectSymbol,
  onBack,
  onOpenMarketTalks,
  onOpenGlossary,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(initialSymbol || null);
  const [liveData, setLiveData] = useState<LiveStockData | null>(null);
  const [loadingStock, setLoadingStock] = useState(false);
  const [stockError, setStockError] = useState<string | null>(null);

  const [remoteHits, setRemoteHits] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [recentItems, setRecentItems] = useState<RecentStockEntry[]>([]);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchTimer = useRef<number | null>(null);

  useEffect(() => {
    setRecentItems(getRecentStockEntries());
  }, []);

  useEffect(() => {
    if (initialSymbol) {
      loadStock(initialSymbol);
    } else {
      setSelectedSymbol(null);
      setLiveData(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSymbol]);

  // Debounced live search across ALL NSE & BSE stocks
  useEffect(() => {
    const q = query.trim();
    if (searchTimer.current) window.clearTimeout(searchTimer.current);
    if (q.length < 2) {
      setRemoteHits([]);
      setSearching(false);
      return;
    }

    setSearching(true);
    searchTimer.current = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/stoxdna/search?q=${encodeURIComponent(q)}`);
        if (res.ok) {
          const json = (await res.json()) as { results?: SearchHit[] };
          setRemoteHits(json.results ?? []);
        }
      } catch {
        // fallback to local list if offline
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => {
      if (searchTimer.current) window.clearTimeout(searchTimer.current);
    };
  }, [query]);

  async function loadStock(symbol: string, yahooSymbol?: string) {
    const clean = symbol.toUpperCase().replace(/\.(NS|BO)$/, "");
    setSelectedSymbol(clean);
    setLoadingStock(true);
    setStockError(null);

    const localFallback = STOXDNA_STOCKS.find((s) => s.symbol === clean) ?? null;
    if (localFallback) {
      setLiveData(localFallback);
      saveRecentStockEntry({
        symbol: localFallback.symbol,
        name: localFallback.name,
        board: localFallback.board,
        price: localFallback.price,
        dayChangePct: localFallback.dayChangePct,
        ratingScore: localFallback.ratingScore,
        ratingGrade: localFallback.ratingGrade,
      });
      setRecentItems(getRecentStockEntries());
    }

    try {
      const qs = new URLSearchParams({ symbol: clean });
      if (yahooSymbol) qs.set("yahooSymbol", yahooSymbol);
      const res = await fetch(`/api/stoxdna/stock?${qs.toString()}`, { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as LiveStockData;
        if (data && data.symbol && !("error" in data)) {
          const merged: LiveStockData = {
            ...data,
            peers: localFallback?.peers ?? data.peers,
            moat: localFallback?.moat ?? data.moat,
            ratios: {
              ...localFallback?.ratios,
              ...data.ratios,
            },
          };
          setLiveData(merged);
          saveRecentStockEntry({
            symbol: merged.symbol,
            name: merged.name,
            board: merged.board,
            price: merged.price,
            dayChangePct: merged.dayChangePct,
            ratingScore: merged.ratingScore,
            ratingGrade: merged.ratingGrade,
          });
          setRecentItems(getRecentStockEntries());
        }
      } else if (!localFallback) {
        setStockError(`Could not load fundamental data for ${clean}.`);
      }
    } catch {
      if (!localFallback) {
        setStockError(`Unable to reach live stock data API for ${clean}.`);
      }
    } finally {
      setLoadingStock(false);
    }
  }

  const openStock = (symbol: string, yahooSymbol?: string) => {
    setQuery("");
    setSearchFocused(false);
    onSelectSymbol?.(symbol);
    loadStock(symbol, yahooSymbol);
    window.scrollTo(0, 0);
  };

  const closeStock = () => {
    setSelectedSymbol(null);
    setLiveData(null);
    setStockError(null);
    onSelectSymbol?.(null);
    window.scrollTo(0, 0);
  };

  const combinedSearchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const localMatches: SearchHit[] = (q
      ? STOXDNA_STOCKS.filter(
          (s) =>
            s.symbol.toLowerCase().includes(q) ||
            s.name.toLowerCase().includes(q) ||
            s.sector.toLowerCase().includes(q)
        )
      : STOXDNA_STOCKS.slice(0, 6)
    ).map((s) => ({
      symbol: s.symbol,
      name: s.name,
      exchange: s.board.includes("SME") ? "NSE SME" : "NSE",
      sector: s.sector,
    }));

    const seen = new Set(remoteHits.map((r) => r.symbol));
    const merged = [...remoteHits, ...localMatches.filter((l) => !seen.has(l.symbol))];
    return merged.slice(0, 15);
  }, [query, remoteHits]);

  const sections: { key: StoxDnaCategory; title: string; icon: React.ReactNode }[] = [
    { key: "trending", title: "Trending Stocks", icon: <Flame className="size-4 text-amber-600" /> },
    { key: "most-searched", title: "Most Searched Stocks", icon: <Search className="size-4 text-sky-600" /> },
    { key: "top-fundamental", title: "Top Fundamental Stocks", icon: <Award className="size-4 text-emerald-600" /> },
    { key: "improving", title: "Stocks with Improving Fundamentals", icon: <TrendingUp className="size-4 text-emerald-600" /> },
    { key: "newly-added", title: "Newly Added Stocks (Mainboard & NSE SME)", icon: <Sparkles className="size-4 text-amber-600" /> },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-6 sm:px-6 sm:py-8">
      {/* Prominent Live Search Bar (All NSE & BSE Stocks) */}
      <section className="relative z-20">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-bold text-[var(--fg)] sm:text-2xl">
                StoxDNA · Fundamental Research Engine
              </h1>
              <p className="text-xs text-[var(--fg-muted)]">
                Understanding a Company&apos;s Fundamentals · Live Search for All NSE &amp; BSE Stocks (Mainboard &amp; SME)
              </p>
            </div>
            {selectedSymbol && (
              <button
                type="button"
                onClick={closeStock}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3 py-1 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand-soft)]"
              >
                <ArrowLeft className="size-3.5" />
                StoxDNA Dashboard
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--fg-muted)]" />
            {searching && (
              <Loader2 className="absolute right-3.5 top-1/2 size-4 -translate-y-1/2 animate-spin text-[var(--brand)]" />
            )}
            <input
              type="search"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 200)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchFocused(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && combinedSearchResults.length > 0) {
                  e.preventDefault();
                  const first = combinedSearchResults[0];
                  openStock(first.symbol, first.yahooSymbol);
                }
              }}
              placeholder="Search ANY NSE/BSE stock by name or symbol (e.g. RELIANCE, HDFCBANK, INFY, ZOMATO, SUZLON, SME)..."
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] py-3 pl-10 pr-10 text-sm text-[var(--fg)] outline-none focus:border-[var(--brand)] focus:bg-[var(--surface)]"
            />

            {searchFocused && (
              <div className="absolute left-0 right-0 top-full mt-1.5 max-h-80 overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-lg">
                {combinedSearchResults.length === 0 ? (
                  <div className="px-3 py-4 text-center text-xs text-[var(--fg-muted)]">
                    {searching ? "Searching all NSE & BSE stocks..." : "No matching NSE/BSE stock found."}
                  </div>
                ) : (
                  combinedSearchResults.map((s) => (
                    <button
                      key={`${s.symbol}-${s.exchange}`}
                      type="button"
                      onMouseDown={() => openStock(s.symbol, s.yahooSymbol)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--surface-2)]"
                    >
                      <div>
                        <span className="font-bold text-[var(--fg)]">{s.symbol}</span>{" "}
                        <span className="text-[var(--fg-secondary)]">· {s.name}</span>
                      </div>
                      <span className="rounded-md bg-[var(--surface-2)] px-2 py-0.5 text-[10px] font-semibold text-[var(--brand)]">
                        {s.exchange}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= VIEW 1: HOMEPAGE DASHBOARD ================= */}
      {!selectedSymbol ? (
        <div className="flex flex-col gap-7">
          {recentItems.length > 0 && (
            <section className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <History className="size-4 text-[var(--brand)]" />
                <h2 className="text-base font-bold text-[var(--fg)]">Recently Viewed Stocks</h2>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {recentItems.map((s) => (
                  <StockMiniCard key={`rec-${s.symbol}`} stock={s} onSelect={(sym) => openStock(sym)} />
                ))}
              </div>
            </section>
          )}

          {sections.map((sec) => {
            const list = STOXDNA_STOCKS.filter((s) => s.categories.includes(sec.key));
            return (
              <section key={sec.key} className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  {sec.icon}
                  <h2 className="text-base font-bold text-[var(--fg)]">{sec.title}</h2>
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => (
                    <StockMiniCard
                      key={`${sec.key}-${s.symbol}`}
                      stock={s}
                      onSelect={(sym) => openStock(sym)}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : loadingStock && !liveData ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-16">
          <Loader2 className="size-7 animate-spin text-[var(--brand)]" />
          <p className="text-sm font-medium text-[var(--fg-secondary)]">
            Fetching live NSE/BSE fundamentals for <strong>{selectedSymbol}</strong>...
          </p>
        </div>
      ) : stockError && !liveData ? (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-6 text-center text-sm text-rose-800">
          {stockError}
        </div>
      ) : liveData ? (
        /* ================= VIEW 2: DEDICATED STOCK RESEARCH DASHBOARD ================= */
        <div className="flex flex-col gap-6">
          {/* Stock Hero Summary */}
          <section className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[var(--brand)] px-2.5 py-1 text-xs font-bold text-white">
                  {liveData.symbol}
                </span>
                <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--fg-secondary)]">
                  {liveData.board} · {liveData.sector}
                </span>
                <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800">
                  {liveData.sourceAttribution}
                </span>
                {loadingStock && <Loader2 className="size-3.5 animate-spin text-[var(--brand)]" />}
              </div>

              <h2 className="text-xl font-bold text-[var(--fg)] sm:text-2xl">{liveData.name}</h2>

              <div className="mt-1 flex flex-wrap items-baseline gap-4">
                <span className="num text-2xl font-bold text-[var(--fg)]">
                  ₹{liveData.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
                <span
                  className={`num text-sm font-bold ${
                    liveData.dayChangePct >= 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {liveData.dayChangePct >= 0 ? "+" : ""}
                  {liveData.dayChangePct.toFixed(2)}% today
                </span>
                {liveData.mcapCr > 0 && (
                  <span className="num text-xs text-[var(--fg-muted)]">
                    Market Cap:{" "}
                    <strong className="text-[var(--fg)]">
                      ₹{liveData.mcapCr.toLocaleString("en-IN")} Cr
                    </strong>
                  </span>
                )}
                {liveData.highLow && (
                  <span className="num text-xs text-[var(--fg-muted)]">
                    52W High / Low: <strong className="text-[var(--fg)]">{liveData.highLow}</strong>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start justify-center rounded-xl border border-emerald-500/30 bg-emerald-50/70 px-5 py-3.5 md:items-end">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                StoxDNA Fundamental Rating
              </div>
              <div className="num mt-1 text-3xl font-extrabold text-[var(--brand)]">
                {liveData.ratingScore}
                <span className="text-base font-semibold text-emerald-700">/100</span>
              </div>
              <div className="text-xs font-bold text-emerald-900">
                Grade {liveData.ratingGrade} · {liveData.ratingLabel}
              </div>
            </div>
          </section>

          {/* 1. Business Overview & Growth */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                <Building2 className="size-4" />
                Business Overview (Reported Data)
              </div>
              <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                {liveData.businessOverview}
              </p>
              {liveData.moat && (
                <div className="mt-3 rounded-xl bg-[var(--surface-2)] p-3 text-xs text-[var(--fg-secondary)]">
                  <strong className="text-[var(--fg)]">Economic Moat: </strong>
                  {liveData.moat}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                <Activity className="size-4" />
                Revenue &amp; Profit Growth (CAGR)
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "3Y Sales CAGR", val: liveData.growth.salesCagr3Y },
                  { label: "3Y Profit CAGR", val: liveData.growth.patCagr3Y },
                  { label: "5Y Sales CAGR", val: liveData.growth.salesCagr5Y },
                  { label: "5Y Profit CAGR", val: liveData.growth.patCagr5Y },
                  { label: "Latest / TTM Sales", val: liveData.growth.salesYoy ?? null },
                  { label: "Latest / TTM Profit", val: liveData.growth.patYoy ?? null },
                ].map((g) => (
                  <div key={g.label} className="rounded-xl bg-[var(--surface-2)] p-3">
                    <div className="text-[11px] text-[var(--fg-muted)]">{g.label}</div>
                    <div
                      className={`num mt-0.5 text-lg font-bold ${
                        g.val === null || g.val === undefined
                          ? "text-[var(--fg-muted)]"
                          : g.val < 0
                          ? "text-rose-600"
                          : "text-emerald-600"
                      }`}
                    >
                      {g.val !== null && g.val !== undefined ? `${g.val}%` : "N/A"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Ratios: Profitability (ROCE/ROE/ROA), Financial Health & Cash Flows, Valuation Metrics */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Profitability Ratios
              </div>
              <dl className="flex flex-col gap-2 text-xs tabular-nums">
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">ROCE</dt>
                  <dd className="font-bold text-emerald-600">{liveData.ratios.rocePct || "—"}%</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">ROE</dt>
                  <dd className="font-bold text-[var(--fg)]">{liveData.ratios.roePct || "—"}%</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--fg-muted)]">ROA (Return on Assets)</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.roaPct ? `${liveData.ratios.roaPct}%` : "N/A"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Debt &amp; Cash Flows
              </div>
              <dl className="flex flex-col gap-2 text-xs tabular-nums">
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">Debt / Equity</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.debtToEquity !== undefined
                      ? `${liveData.ratios.debtToEquity.toFixed(2)}×`
                      : "N/A"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">Interest Coverage</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.interestCoverage ? `${liveData.ratios.interestCoverage}×` : "N/A"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">Operating Cash Flow (CFO)</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.cfoCr ? `₹${liveData.ratios.cfoCr.toLocaleString("en-IN")} Cr` : "N/A"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--fg-muted)]">Free Cash Flow (FCF)</dt>
                  <dd className="font-bold text-emerald-600">
                    {liveData.ratios.fcfCr ? `₹${liveData.ratios.fcfCr.toLocaleString("en-IN")} Cr` : "N/A"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Valuation Metrics
              </div>
              <dl className="flex flex-col gap-2 text-xs tabular-nums">
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">Stock P/E</dt>
                  <dd className="font-bold text-[var(--fg)]">{liveData.ratios.pe || "—"}×</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">Price / Book (P/B)</dt>
                  <dd className="font-bold text-[var(--fg)]">{liveData.ratios.pb || "—"}×</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
                  <dt className="text-[var(--fg-muted)]">EV / EBITDA</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.evEbitda ? `${liveData.ratios.evEbitda}×` : "N/A"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--fg-muted)]">PEG / Div Yield</dt>
                  <dd className="font-bold text-[var(--fg)]">
                    {liveData.ratios.peg ? `${liveData.ratios.peg}×` : "—"} · {liveData.ratios.dividendYieldPct}%
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Shareholding Pattern & Peer Comparison Side-by-Side */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  <Users className="size-4" />
                  Shareholding Pattern
                </div>
                {liveData.shareholding.pledgedPct !== undefined && (
                  <span className="num text-xs font-semibold text-emerald-700">
                    Pledged: {liveData.shareholding.pledgedPct}%
                  </span>
                )}
              </div>
              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div style={{ width: `${liveData.shareholding.promoters}%` }} className="bg-emerald-600" />
                <div style={{ width: `${liveData.shareholding.fii}%` }} className="bg-sky-500" />
                <div style={{ width: `${liveData.shareholding.dii}%` }} className="bg-amber-500" />
                <div style={{ width: `${liveData.shareholding.public}%` }} className="bg-slate-400" />
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs tabular-nums">
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-2)] px-3 py-2">
                  <dt className="text-[var(--fg-muted)]">Promoters</dt>
                  <dd className="font-bold">{liveData.shareholding.promoters}%</dd>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-2)] px-3 py-2">
                  <dt className="text-[var(--fg-muted)]">FIIs</dt>
                  <dd className="font-bold">{liveData.shareholding.fii}%</dd>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-2)] px-3 py-2">
                  <dt className="text-[var(--fg-muted)]">DIIs</dt>
                  <dd className="font-bold">{liveData.shareholding.dii}%</dd>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--surface-2)] px-3 py-2">
                  <dt className="text-[var(--fg-muted)]">Public</dt>
                  <dd className="font-bold">{liveData.shareholding.public}%</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  <Users className="size-4" />
                  Peer Comparison
                </div>
                <span className="text-[11px] text-[var(--fg-muted)]">Click any peer to inspect</span>
              </div>
              {!liveData.peers || liveData.peers.length === 0 ? (
                <p className="text-xs text-[var(--fg-muted)]">No sector peers returned for this stock.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                        <th className="py-1.5 text-left">Company</th>
                        <th className="px-2 py-1.5 text-right">MCap (Cr)</th>
                        <th className="px-2 py-1.5 text-right">P/E</th>
                        <th className="pl-2 py-1.5 text-right">ROCE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveData.peers.map((p) => (
                        <tr
                          key={p.symbol}
                          onClick={() => openStock(p.symbol)}
                          className="cursor-pointer border-b border-[var(--border)] transition-colors last:border-0 hover:bg-[var(--surface-2)]"
                        >
                          <td className="py-2 font-semibold text-[var(--brand)]">{p.symbol}</td>
                          <td className="px-2 py-2 text-right">{p.mcapCr.toLocaleString("en-IN")}</td>
                          <td className="px-2 py-2 text-right">{p.pe || "—"}×</td>
                          <td className="pl-2 py-2 text-right">{p.rocePct || "—"}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* 3. Historical Financial Performance */}
          {liveData.history.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  <BarChart3 className="size-4" />
                  5-Year Historical Financial Performance (₹ Cr)
                </div>
                <span className="text-[11px] text-[var(--fg-muted)]">Revenue · Net Profit · OPM %</span>
              </div>

              <div className="mb-4 overflow-x-auto rounded-xl bg-[var(--surface-2)] p-4">
                <div
                  className="grid min-w-[340px] gap-2"
                  style={{ gridTemplateColumns: `repeat(${liveData.history.length}, minmax(0, 1fr))` }}
                >
                  {liveData.history.map((h) => {
                    const maxVal = Math.max(
                      1,
                      ...liveData.history.map((r) =>
                        Math.max(Math.abs(r.revenueCr), Math.abs(r.patCr))
                      )
                    );
                    const revPct = Math.min(100, Math.max(8, (Math.abs(h.revenueCr) / maxVal) * 100));
                    const patPct = Math.min(100, Math.max(6, (Math.abs(h.patCr) / maxVal) * 100));
                    const isLoss = h.patCr < 0;
                    return (
                      <div key={h.year} className="flex min-w-0 flex-col items-center gap-1.5">
                        <div className="flex h-28 w-full items-end justify-center gap-1 overflow-hidden">
                          <div
                            className="w-3.5 shrink-0 rounded-t bg-emerald-200 sm:w-4"
                            style={{ height: `${revPct}%` }}
                            title={`Revenue: ₹${h.revenueCr.toLocaleString("en-IN")} Cr`}
                          />
                          <div
                            className={`w-3.5 shrink-0 rounded-t sm:w-4 ${
                              isLoss ? "bg-rose-500" : "bg-[var(--brand)]"
                            }`}
                            style={{ height: `${patPct}%` }}
                            title={`Net Profit: ₹${h.patCr.toLocaleString("en-IN")} Cr`}
                          />
                        </div>
                        <div className="num truncate text-[11px] font-bold text-[var(--fg)]">
                          {h.year}
                        </div>
                        <div
                          className={`num text-[10px] font-semibold ${
                            h.opmPct < 0 ? "text-rose-600" : "text-emerald-700"
                          }`}
                        >
                          {h.opmPct}% OPM
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                      <th className="py-2 text-left">Year</th>
                      <th className="px-2 py-2 text-right">Revenue (Cr)</th>
                      <th className="px-2 py-2 text-right">Operating Profit</th>
                      <th className="px-2 py-2 text-right">Net Profit</th>
                      <th className="pl-2 py-2 text-right">OPM %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveData.history.map((h) => (
                      <tr key={h.year} className="border-b border-[var(--border)] last:border-0">
                        <td className="py-2 font-bold text-[var(--fg)]">{h.year}</td>
                        <td className="px-2 py-2 text-right">{h.revenueCr.toLocaleString("en-IN")}</td>
                        <td className={`px-2 py-2 text-right ${h.ebitdaCr < 0 ? "text-rose-600 font-semibold" : ""}`}>
                          {h.ebitdaCr.toLocaleString("en-IN")}
                        </td>
                        <td
                          className={`px-2 py-2 text-right font-semibold ${
                            h.patCr < 0 ? "text-rose-600" : "text-emerald-700"
                          }`}
                        >
                          {h.patCr.toLocaleString("en-IN")}
                        </td>
                        <td className={`pl-2 py-2 text-right ${h.opmPct < 0 ? "text-rose-600" : ""}`}>
                          {h.opmPct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}



          {/* Detailed 5-Year Balance Sheet & Cash Flow Statement (Above AI Expert Review) */}
          {liveData.balanceSheetHistory && liveData.balanceSheetHistory.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  Detailed Balance Sheet (Last 5 Years · ₹ Cr)
                </div>
                <span className="text-[11px] text-[var(--fg-muted)]">Equities, Liabilities &amp; Assets</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                      <th className="py-2 pr-3 text-left">Line Item</th>
                      {liveData.balanceSheetHistory.map((b) => (
                        <th key={b.year} className="px-2 py-2 text-right font-bold text-[var(--fg)]">
                          {b.year}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Equity Capital", key: "equityCap" as const },
                      { label: "Reserves", key: "reserves" as const },
                      { label: "Borrowings (Debt)", key: "borrowings" as const },
                      { label: "Other Liabilities", key: "otherLiab" as const },
                      { label: "Total Liabilities", key: "totalLiab" as const, bold: true },
                      { label: "Fixed Assets", key: "fixedAssets" as const },
                      { label: "CWIP (Capex in Progress)", key: "cwip" as const },
                      { label: "Investments", key: "investments" as const },
                      { label: "Other Assets", key: "otherAssets" as const },
                      { label: "Total Assets", key: "totalAssets" as const, bold: true },
                    ].map((row) => (
                      <tr
                        key={row.key}
                        className={`border-b border-[var(--border)] last:border-0 ${
                          row.bold ? "bg-[var(--surface-2)] font-bold" : ""
                        }`}
                      >
                        <td className="py-2 pr-3 text-left text-[var(--fg-secondary)]">{row.label}</td>
                        {liveData.balanceSheetHistory!.map((b) => {
                          const v = b[row.key] ?? 0;
                          return (
                            <td key={b.year} className="px-2 py-2 text-right text-[var(--fg)]">
                              {v.toLocaleString("en-IN")}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {liveData.cashFlowHistory && liveData.cashFlowHistory.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Cash Flow Statement (Last 5 Years · ₹ Cr)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                      <th className="py-1.5 text-left">Year</th>
                      <th className="px-2 py-1.5 text-right">Operating (CFO)</th>
                      <th className="px-2 py-1.5 text-right">Investing (CFI)</th>
                      <th className="px-2 py-1.5 text-right">Financing (CFF)</th>
                      <th className="pl-2 py-1.5 text-right">Net Cash Flow</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveData.cashFlowHistory.map((cf) => (
                      <tr key={cf.year} className="border-b border-[var(--border)] last:border-0">
                        <td className="py-2 font-bold text-[var(--fg)]">{cf.year}</td>
                        <td
                          className={`px-2 py-2 text-right font-semibold ${
                            cf.cfo < 0 ? "text-rose-600" : "text-emerald-700"
                          }`}
                        >
                          {cf.cfo.toLocaleString("en-IN")}
                        </td>
                        <td className="px-2 py-2 text-right">{cf.cfi.toLocaleString("en-IN")}</td>
                        <td className="px-2 py-2 text-right">{cf.cff.toLocaleString("en-IN")}</td>
                        <td
                          className={`pl-2 py-2 text-right font-semibold ${
                            cf.netCf < 0 ? "text-rose-600" : "text-emerald-700"
                          }`}
                        >
                          {cf.netCf.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 5. AI Expert Analysis (Above News & Filings) */}
          <section className="flex flex-col gap-4 rounded-2xl border-2 border-sky-500/30 bg-sky-50/40 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="size-5 text-sky-700" />
                <div>
                  <h3 className="text-base font-bold text-[var(--fg)]">AI Expert Fundamental Analyst</h3>
                  <p className="text-xs text-[var(--fg-muted)]">
                    AI-generated synthesis grounded in live reported financial metrics
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-[11px] font-bold text-sky-800">
                AI-Generated Analysis · Educational Only
              </span>
            </div>

            <p className="text-sm font-medium leading-relaxed text-[var(--fg)]">
              {liveData.aiAnalysis.summary}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {liveData.aiAnalysis.pillars.map((pil) => (
                <div key={pil.label} className="rounded-xl border border-sky-200 bg-white p-3">
                  <div className="text-[11px] font-semibold text-[var(--fg-muted)]">{pil.label}</div>
                  <div className="num mt-0.5 text-lg font-bold text-sky-700">{pil.score}/10</div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--fg-secondary)]">{pil.note}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-700">
                  <CheckCircle2 className="size-4" />
                  Bull Case / Pros
                </div>
                <ul className="flex flex-col gap-1.5 text-xs text-[var(--fg-secondary)]">
                  {liveData.aiAnalysis.bullCase.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-amber-700">
                  <AlertTriangle className="size-4" />
                  Bear Case / Risks &amp; Cons
                </div>
                <ul className="flex flex-col gap-1.5 text-xs text-[var(--fg-secondary)]">
                  {liveData.aiAnalysis.bearCase.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Compact Side-by-Side: Live Google News | Official NSE/BSE Filings */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                <Newspaper className="size-4" />
                Live Google News &amp; Market Updates
              </div>
              {liveData.news.length === 0 ? (
                <p className="text-xs text-[var(--fg-muted)]">No recent news headlines returned.</p>
              ) : (
                <div className="flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
                  {liveData.news.map((n, i) => (
                    <div key={i} className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
                      <div className="text-xs font-semibold text-[var(--fg)]">{n.title}</div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
                        <span>
                          {n.source} · {n.date}
                        </span>
                        {n.link && (
                          <a
                            href={n.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-[var(--brand)] hover:underline"
                          >
                            Read <ExternalLink className="size-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                <Building2 className="size-4" />
                Official NSE / BSE Filings &amp; Annual Reports
              </div>
              {!liveData.filings || liveData.filings.length === 0 ? (
                <p className="text-xs text-[var(--fg-muted)]">No filings available for this stock.</p>
              ) : (
                <div className="flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
                  {liveData.filings.map((f, i) => (
                    <a
                      key={i}
                      href={f.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 transition-colors hover:border-[var(--brand)]"
                    >
                      <div className="min-w-0">
                        <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-bold text-[var(--brand)]">
                            {f.category}
                          </span>
                          <span className="font-semibold text-[var(--fg-muted)]">
                            {(f as { date?: string }).date || "Recent"}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[var(--fg)]">{f.title}</div>
                      </div>
                      <ExternalLink className="size-3.5 shrink-0 text-[var(--brand)]" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
