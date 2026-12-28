"use client";

import { useRef, useState } from "react";
import { Calendar, Download, Share2, Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import { MarketWrappedData } from "@/lib/stoxnews/types";

interface Props {
  data: MarketWrappedData | null;
  loading: boolean;
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export function MarketWrappedPanel({ data, loading, selectedDate, onDateChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgStatus, setImgStatus] = useState<string>("");

  const renderWrappedCanvas = (): string | null => {
    if (!data || !canvasRef.current) return null;
    const canvas = canvasRef.current;
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, "#064e3b");
    grad.addColorStop(0.5, "#0f172a");
    grad.addColorStop(1, "#020617");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Header
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.fillText("STOXNEWS · TODAY'S MARKET WRAPPED", 64, 96);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 52px system-ui, sans-serif";
    ctx.fillText(data.tradingDate, 64, 162);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "24px system-ui, sans-serif";
    ctx.fillText("Don't just read the news. Understand its impact on businesses.", 64, 206);

    // Indices grid
    let y = 270;
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 26px system-ui, sans-serif";
    ctx.fillText("MARKET INDICES", 64, y);
    y += 28;

    data.indices.slice(0, 4).forEach((idx, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 64 + col * 485;
      const by = y + row * 125;

      ctx.fillStyle = "rgba(255,255,255,0.07)";
      ctx.fillRect(bx, by, 465, 105);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "bold 24px system-ui, sans-serif";
      ctx.fillText(idx.name, bx + 24, by + 40);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 34px system-ui, sans-serif";
      ctx.fillText(
        idx.price !== null ? idx.price.toLocaleString("en-IN") : "Unavailable",
        bx + 24,
        by + 84
      );

      if (idx.changePct !== null) {
        ctx.fillStyle = idx.changePct >= 0 ? "#34d399" : "#fb7185";
        ctx.font = "bold 26px system-ui, sans-serif";
        ctx.fillText(
          `${idx.changePct >= 0 ? "+" : ""}${idx.changePct.toFixed(2)}%`,
          bx + 310,
          by + 84
        );
      }
    });

    y += 290;
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 26px system-ui, sans-serif";
    ctx.fillText("TOP NEWS IMPACT HIGHLIGHTS", 64, y);
    y += 30;

    data.topNews.slice(0, 3).forEach((n, i) => {
      const by = y + i * 150;
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(64, by, 952, 130);

      ctx.fillStyle = "#34d399";
      ctx.font = "bold 20px system-ui, sans-serif";
      ctx.fillText(`${n.category.toUpperCase()} · IMPACT ${n.impactScore}/100 · ${n.sentiment.toUpperCase()}`, 88, by + 38);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px system-ui, sans-serif";
      const line1 = n.headline.slice(0, 58);
      const line2 = n.headline.slice(58, 114);
      ctx.fillText(line1, 88, by + 78);
      if (line2) ctx.fillText(line2 + (n.headline.length > 114 ? "..." : ""), 88, by + 110);
    });

    // Footer
    ctx.fillStyle = "#64748b";
    ctx.font = "20px system-ui, sans-serif";
    ctx.fillText("Generated from verified StoxNews & Yahoo Finance data · Educational use only", 64, 1290);

    return canvas.toDataURL("image/png");
  };

  const handleDownload = () => {
    const url = renderWrappedCanvas();
    if (!url || !data) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `stoxnews-wrapped-${data.tradingDate}.png`;
    a.click();
    setImgStatus("Downloaded PNG image!");
    setTimeout(() => setImgStatus(""), 2500);
  };

  const handleShare = async () => {
    const url = renderWrappedCanvas();
    if (!url || !data) return;
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const file = new File([blob], `stoxnews-wrapped-${data.tradingDate}.png`, { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `StoxNews Market Wrapped · ${data.tradingDate}`,
          text: "Today's Indian Stock Market Wrapped by StoxNews",
          files: [file],
        });
        return;
      }
    } catch {
      // fallback to download
    }
    handleDownload();
  };

  if (loading || !data) {
    return (
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--fg-muted)]">
        Generating Today&apos;s Market Wrapped from live index &amp; news data...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 p-5 text-white">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="size-3.5" />
            Today&apos;s Market Wrapped · {data.tradingDate}
          </span>
          <h2 className="mt-1 text-xl font-bold sm:text-2xl">
            Daily Indian Market &amp; News Intelligence Summary
          </h2>
          <p className="mt-0.5 text-xs text-slate-300">
            Live index performance paired with top fundamental news catalysts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data.recentTradingSessions && data.recentTradingSessions.length > 0 && (
            <label className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Calendar className="size-3.5 text-emerald-300" />
              <select
                value={selectedDate || data.tradingDate}
                onChange={(e) => onDateChange(e.target.value)}
                aria-label="Filter Market Wrapped by trading session date"
                className="bg-transparent text-xs font-bold text-white focus:outline-none [&>option]:text-slate-900"
              >
                {data.recentTradingSessions.map((d) => (
                  <option key={d} value={d}>
                    Trading Session: {d}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Download className="size-3.5" />
            Download Image
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            <Share2 className="size-3.5" />
            Share
          </button>
        </div>
      </div>

      {imgStatus && (
        <div className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
          {imgStatus}
        </div>
      )}

      {/* Indices */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {data.indices.map((idx) => {
          const up = (idx.changePct ?? 0) >= 0;
          return (
            <div
              key={idx.symbol}
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5"
            >
              <div className="text-xs font-semibold text-[var(--fg-muted)]">{idx.name}</div>
              <div className="num mt-1 text-lg font-bold text-[var(--fg)]">
                {idx.price !== null ? idx.price.toLocaleString("en-IN") : "Unavailable"}
              </div>
              {idx.changePct !== null && (
                <div
                  className={`num mt-0.5 inline-flex items-center gap-1 text-xs font-bold ${
                    up ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  {up ? "+" : ""}
                  {idx.changePct.toFixed(2)}%
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Gainers, Losers & Most Active */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { title: "Top Gainers", list: data.topGainers, color: "text-emerald-600" },
          { title: "Top Losers", list: data.topLosers, color: "text-rose-600" },
          { title: "Most Active (Volume)", list: data.mostActive, color: "text-[var(--fg)]" },
        ].map((grp) => (
          <div
            key={grp.title}
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
              {grp.title}
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              {grp.list.length === 0 ? (
                <p className="text-xs text-[var(--fg-muted)]">Live quote feed unavailable</p>
              ) : (
                grp.list.map((s) => (
                  <div
                    key={s.symbol}
                    className="flex items-center justify-between rounded-lg bg-[var(--surface-2)] px-3 py-2 text-xs"
                  >
                    <span className="font-bold text-[var(--fg)]">{s.symbol}</span>
                    <div className="num text-right">
                      <span className="font-semibold text-[var(--fg)]">₹{s.price.toLocaleString("en-IN")}</span>{" "}
                      <span className={`font-bold ${s.changePct >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                        ({s.changePct >= 0 ? "+" : ""}{s.changePct.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Top 5 Stories & Sentiment */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
            Top 5 Market-Moving News Stories
          </h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {data.topNews.map((n, i) => (
              <li key={n.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[var(--brand)]">#{i + 1} · {n.category}</span>
                  <span className="font-semibold text-[var(--fg-muted)]">
                    Impact {n.impactScore}/100 · {n.sentiment}
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold text-[var(--fg)]">{n.headline}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--fg-muted)]">
            News Sentiment Breakdown
          </h3>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl bg-emerald-50 p-2.5">
              <div className="num text-lg font-bold text-emerald-700">{data.sentimentDistribution.bullish}</div>
              <div className="text-[11px] font-semibold text-emerald-800">Bullish</div>
            </div>
            <div className="rounded-xl bg-rose-50 p-2.5">
              <div className="num text-lg font-bold text-rose-700">{data.sentimentDistribution.bearish}</div>
              <div className="text-[11px] font-semibold text-rose-800">Bearish</div>
            </div>
            <div className="rounded-xl bg-slate-100 p-2.5">
              <div className="num text-lg font-bold text-slate-700">{data.sentimentDistribution.neutral}</div>
              <div className="text-[11px] font-semibold text-slate-700">Neutral</div>
            </div>
          </div>
          {data.bestNewsSector && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
              <div className="font-bold text-emerald-900">Most Positive News Sector</div>
              <div className="mt-0.5 text-emerald-800">
                {data.bestNewsSector.sector} ({data.bestNewsSector.positiveCount} bullish items)
              </div>
            </div>
          )}
          {data.biggestPositive && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-xs">
              <div className="font-bold text-[var(--fg)]">Key Positive Catalyst</div>
              <p className="mt-0.5 text-[var(--fg-secondary)]">{data.biggestPositive.headline}</p>
            </div>
          )}
        </div>
      </div>

      {/* Hidden Canvas for Shareable PNG Generation */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
