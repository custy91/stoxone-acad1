"use client";

import { useEffect, useState } from "react";
import { Activity, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import { MarketIndexQuote, MarketPoll } from "@/lib/stoxnews/types";
import { useStoxNewsPrefs } from "@/lib/stoxnews/client";
import { MarketPulsePanel } from "../stoxnews/MarketPulsePanel";

export function StoxPulseView() {
  const [indices, setIndices] = useState<MarketIndexQuote[]>([]);
  const [polls, setPolls] = useState<MarketPoll[]>([]);
  const [loading, setLoading] = useState(true);
  const { prefs } = useStoxNewsPrefs();

  const load = async () => {
    setLoading(true);
    try {
      const [wrapRes, pollRes] = await Promise.all([
        fetch("/api/stoxnews/wrapped"),
        fetch("/api/stoxnews/polls"),
      ]);
      if (wrapRes.ok) {
        const w = await wrapRes.json();
        setIndices(w.indices || []);
      }
      if (pollRes.ok) {
        const p = await pollRes.json();
        setPolls(p.polls || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Build visual bar heights from live index changes
  const chartItems = indices.map((idx) => ({
    name: idx.name,
    pct: idx.changePct ?? 0,
    price: idx.price,
  }));
  const maxAbs = Math.max(1, ...chartItems.map((c) => Math.abs(c.pct)));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            <Activity className="size-3.5" />
            StoxPulse · Live Market Breadth &amp; Sentiment
          </span>
          <h1 className="mt-1 text-2xl font-bold text-[var(--fg)]">
            Indian Market Index Graph &amp; Community Pulse
          </h1>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)]"
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Pulse
        </button>
      </div>

      {/* Live Index Performance Graph */}
      <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
        <h2 className="text-sm font-bold text-[var(--fg)]">
          Live NSE / BSE Index Comparison Graph
        </h2>
        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
          Real-time percentage movement across Nifty 50, Sensex, Bank Nifty, Midcap &amp; Smallcap
        </p>

        {loading ? (
          <div className="py-10 text-center text-xs text-[var(--fg-muted)]">
            Loading live index graph...
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
            {chartItems.map((item) => {
              const up = item.pct >= 0;
              const barPct = Math.max(12, Math.round((Math.abs(item.pct) / maxAbs) * 100));
              return (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--fg-muted)]">{item.name}</div>
                    <div className="num mt-1 text-lg font-bold text-[var(--fg)]">
                      {item.price !== null ? item.price.toLocaleString("en-IN") : "Unavailable"}
                    </div>
                  </div>

                  {/* Bar visual */}
                  <div className="flex h-20 items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        up ? "bg-emerald-500/85" : "bg-rose-500/85"
                      }`}
                      style={{ height: `${barPct}%` }}
                    />
                  </div>

                  <div
                    className={`num inline-flex items-center gap-1 text-xs font-bold ${
                      up ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {up ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
                    {up ? "+" : ""}
                    {item.pct.toFixed(2)}%
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Market Pulse Polls */}
      <MarketPulsePanel
        polls={polls}
        clientId={prefs.clientId}
        onVoteSuccess={(updated) =>
          setPolls((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        }
      />
    </div>
  );
}
