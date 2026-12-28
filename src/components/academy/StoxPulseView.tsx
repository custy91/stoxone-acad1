"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  BarChart2,
  ExternalLink,
  FlaskConical,
  Layers,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { MarketIndexQuote, MarketPoll } from "@/lib/stoxnews/types";
import { useStoxNewsPrefs } from "@/lib/stoxnews/client";
import { MarketPulsePanel } from "../stoxnews/MarketPulsePanel";

type PulseTab = "marketlab" | "smart" | "sector" | "lab" | "pulse";

export function StoxPulseView() {
  const [tab, setTab] = useState<PulseTab>("marketlab");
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

  const chartItems = indices.map((idx) => ({
    name: idx.name,
    pct: idx.changePct ?? 0,
    price: idx.price,
  }));
  const maxAbs = Math.max(1, ...chartItems.map((c) => Math.abs(c.pct)));

  const iframeSrc =
    tab === "marketlab"
      ? "/marketlab/"
      : tab === "smart"
      ? "/smart.html"
      : tab === "sector"
      ? "/sector.html"
      : tab === "lab"
      ? "/lab.html"
      : "";

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 sm:p-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            <Activity className="size-3.5" />
            StoxPulse · Powered by MarketLab
          </span>
          <h1 className="mt-1 text-xl font-bold text-[var(--fg)] sm:text-2xl">
            Smart Money, Sector Money Flow &amp; Market Pulse
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {iframeSrc && (
            <a
              href={iframeSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)]"
            >
              Open Fullscreen
              <ExternalLink className="size-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)]"
          >
            <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "marketlab", label: "MarketLab Hub", icon: <Layers className="size-3.5" /> },
            { id: "smart", label: "Smart Money", icon: <Zap className="size-3.5" /> },
            { id: "sector", label: "Money Flow (Sector Map)", icon: <BarChart2 className="size-3.5" /> },
            { id: "lab", label: "Backtest Lab", icon: <FlaskConical className="size-3.5" /> },
            { id: "pulse", label: "Index Graph & Polls", icon: <Activity className="size-3.5" /> },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              tab === t.id
                ? "bg-[var(--brand)] text-white shadow-xs"
                : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--brand)] hover:text-[var(--fg)]"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {iframeSrc ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xs">
          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title="MarketLab Workspace"
            className="h-[78vh] min-h-[640px] w-full border-0"
          />
        </div>
      ) : (
        <>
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

          <MarketPulsePanel
            polls={polls}
            clientId={prefs.clientId}
            onVoteSuccess={(updated) =>
              setPolls((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
            }
          />
        </>
      )}
    </div>
  );
}
