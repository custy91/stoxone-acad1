"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Play } from "lucide-react";
import { MarketSimChartParams } from "@/lib/academy/types";

interface Props {
  params: MarketSimChartParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function MarketSimChartWidget({ params, onTick, onWin, won }: Props) {
  const [beatIdx, setBeatIdx] = useState(0);
  const [tickCursor, setTickCursor] = useState(0); // number of ticks revealed within current beat
  const [playing, setPlaying] = useState(false);
  const [inspectIdx, setInspectIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  // Build flat tick list with beat boundaries
  const allBeats = params.beats;
  const beatStarts = useMemo(() => {
    const starts: number[] = [];
    let acc = 0;
    for (const b of allBeats) {
      starts.push(acc);
      acc += b.ticks.length;
    }
    return starts;
  }, [allBeats]);

  const totalAllTicks = useMemo(
    () => allBeats.reduce((a, b) => a + b.ticks.length, 0),
    [allBeats]
  );

  // Total revealed ticks so far (beat 0 starts with its 1st tick visible so the chart is never blank)
  const revealedCount = useMemo(() => {
    if (beatIdx >= allBeats.length) return totalAllTicks;
    return Math.min(totalAllTicks, beatStarts[beatIdx] + Math.max(1, tickCursor));
  }, [beatIdx, tickCursor, beatStarts, allBeats.length, totalAllTicks]);

  const flatTicks = useMemo(() => allBeats.flatMap((b) => b.ticks), [allBeats]);
  const visibleTicks = flatTicks.slice(0, revealedCount);

  const activeIdx =
    inspectIdx !== null && inspectIdx < visibleTicks.length
      ? inspectIdx
      : Math.max(0, visibleTicks.length - 1);
  const currentTick = visibleTicks[activeIdx] ?? [params.entryPrice, 0];
  const mainVal = currentTick[0];
  const subVal = currentTick[1];
  const deltaMain = mainVal - params.entryPrice;

  const isBeatFinished =
    beatIdx < allBeats.length && tickCursor >= allBeats[beatIdx].ticks.length;
  const allDone = beatIdx >= allBeats.length - 1 && isBeatFinished;

  useEffect(() => {
    if (allDone && !won) {
      onWin(0);
    }
  }, [allDone, won, onWin]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handlePlayNext = () => {
    if (playing || allDone) return;
    onTick();
    setInspectIdx(null);

    const targetBeat = beatIdx === 0 && tickCursor === 0 ? 0 : beatIdx + 1;
    if (targetBeat >= allBeats.length) return;

    setBeatIdx(targetBeat);
    setTickCursor(1);
    setPlaying(true);

    const targetLen = allBeats[targetBeat].ticks.length;
    let cur = 1;

    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      cur += 1;
      setTickCursor(cur);
      if (cur >= targetLen) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setPlaying(false);
      }
    }, 85);
  };

  // Main SVG Chart dimensions
  const W = 380;
  const H = 148;
  const padL = 42;
  const padR = 52;
  const padT = 16;
  const padB = 22;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  const toX = (i: number) =>
    totalAllTicks <= 1 ? padL : padL + (i / (totalAllTicks - 1)) * chartW;
  const toY = (v: number) => {
    const clamped = Math.max(params.yMin, Math.min(params.yMax, v));
    return padT + (1 - (clamped - params.yMin) / Math.max(1, params.yMax - params.yMin)) * chartH;
  };

  const mainPath = visibleTicks
    .map((t, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(t[0]).toFixed(1)}`)
    .join(" ");

  const areaPath =
    visibleTicks.length > 0
      ? `${mainPath} L ${toX(visibleTicks.length - 1).toFixed(1)} ${(padT + chartH).toFixed(1)} L ${toX(0).toFixed(1)} ${(padT + chartH).toFixed(1)} Z`
      : "";

  const headX = toX(activeIdx);
  const headY = toY(mainVal);

  // Secondary Mini Chart (P&L / Sub-metric)
  const subH = 44;
  const subMaxAbs = Math.max(
    10,
    ...flatTicks.map((t) => Math.abs(t[1]))
  );
  const subZeroY = subH / 2;
  const toSubY = (v: number) => subZeroY - (v / subMaxAbs) * (subH / 2 - 4);
  const subPath = visibleTicks
    .map((t, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toSubY(t[1]).toFixed(1)}`)
    .join(" ");
  const subArea =
    visibleTicks.length > 0
      ? `${subPath} L ${toX(visibleTicks.length - 1).toFixed(1)} ${subZeroY} L ${toX(0).toFixed(1)} ${subZeroY} Z`
      : "";

  const currentBeatObj = allBeats[Math.min(beatIdx, allBeats.length - 1)];
  const nextBeatObj = allBeats[beatIdx + 1];
  const yTicks = [params.yMax, Math.round((params.yMax + params.yMin) / 2), params.yMin];

  const mainPrefix = params.mainPrefix ?? "₹";
  const subPrefix = params.subPrefix ?? "";
  const subSuffix = params.subSuffix ?? "";

  return (
    <div className="flex flex-col gap-3" data-no-swipe="true">
      {/* Step Pills */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {allBeats.map((b, i) => {
            const done = i < beatIdx || (i === beatIdx && isBeatFinished);
            const active = i === beatIdx && !isBeatFinished;
            return (
              <span
                key={b.stepLabel}
                className={`h-1.5 rounded-full transition-all ${
                  active
                    ? "w-6 bg-[var(--brand)]"
                    : done
                    ? "w-3 bg-emerald-500"
                    : "w-3 bg-slate-200"
                }`}
              />
            );
          })}
        </div>
        <span className="text-[11px] font-medium text-[var(--fg-muted)]">
          Step {Math.min(beatIdx + 1, allBeats.length)} of {allBeats.length} · {currentBeatObj.stepLabel}
        </span>
      </div>

      {/* Live Header Readout */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">
            {params.symbol} · {params.subtitle}
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="num text-xl font-bold text-[var(--fg)]">
              {mainPrefix}
              {Math.round(mainVal).toLocaleString("en-IN")}
            </span>
            <span
              className={`num text-xs font-semibold ${
                deltaMain >= 0 ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {deltaMain >= 0 ? "+" : ""}
              {Math.round(deltaMain).toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[11px] text-[var(--fg-muted)]">{params.subLabel}</div>
          <div
            className={`num text-lg font-bold ${
              subVal >= 0 ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {subVal > 0 && subPrefix === "+" ? "+" : ""}
            {subPrefix === "₹" && subVal >= 0 ? "+" : ""}
            {subPrefix}
            {subVal.toLocaleString("en-IN", { maximumFractionDigits: 1 })}
            {subSuffix}
          </div>
        </div>
      </div>

      {/* Narrative + Play Button Box */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
        {(isBeatFinished || beatIdx > 0) && (
          <div className="mb-2 flex items-start gap-2 text-xs text-[var(--fg-secondary)]">
            <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
            <span>{currentBeatObj.doneText}</span>
          </div>
        )}

        {!allDone ? (
          <div className="flex flex-col gap-2.5">
            <p className="text-xs font-semibold text-[var(--fg)]">
              {beatIdx === 0 && tickCursor === 0
                ? currentBeatObj.nextPrompt
                : nextBeatObj?.nextPrompt ?? currentBeatObj.nextPrompt}
            </p>
            <motion.button
              type="button"
              disabled={playing}
              whileTap={{ scale: 0.97 }}
              onClick={handlePlayNext}
              className="ac-nudge inline-flex w-fit items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:brightness-110 disabled:opacity-60"
              data-nudge={!playing ? "true" : undefined}
            >
              <Play className="size-3.5 fill-current" />
              {playing
                ? "Playing..."
                : beatIdx === 0 && tickCursor === 0
                ? currentBeatObj.buttonLabel
                : nextBeatObj?.buttonLabel ?? "Continue"}
            </motion.button>
          </div>
        ) : (
          <div className="text-xs font-semibold text-emerald-700">
            Simulation complete — hover or tap any point on the chart to inspect!
          </div>
        )}
      </div>

      {/* Main Animated SVG Chart */}
      <div className="relative rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-40 w-full select-none overflow-visible"
          onPointerMove={(e) => {
            if (playing || visibleTicks.length <= 1) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * W;
            const frac = Math.max(0, Math.min(1, (relX - padL) / chartW));
            const idx = Math.min(
              visibleTicks.length - 1,
              Math.round(frac * (totalAllTicks - 1))
            );
            setInspectIdx(idx);
          }}
          onPointerLeave={() => setInspectIdx(null)}
        >
          <defs>
            <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Y grid lines & labels */}
          {yTicks.map((yt) => (
            <g key={yt}>
              <line
                x1={padL}
                x2={W - padR}
                y1={toY(yt)}
                y2={toY(yt)}
                stroke="rgba(15,23,42,0.08)"
                strokeWidth="1"
              />
              <text x={padL - 6} y={toY(yt) + 3} textAnchor="end" className="fill-slate-400 text-[9px] num">
                {yt.toLocaleString("en-IN")}
              </text>
            </g>
          ))}

          {/* Beat divider bands & labels */}
          {allBeats.map((b, i) => {
            const x = toX(beatStarts[i]);
            return (
              <g key={b.stepLabel}>
                {i > 0 && (
                  <line
                    x1={x}
                    x2={x}
                    y1={padT}
                    y2={padT + chartH}
                    stroke="rgba(15,23,42,0.07)"
                    strokeWidth="4"
                  />
                )}
                <text
                  x={toX(beatStarts[i] + Math.floor(b.ticks.length / 2))}
                  y={H - 4}
                  textAnchor="middle"
                  className={`text-[9px] font-medium ${
                    i === beatIdx ? "fill-slate-800 font-bold" : "fill-slate-400"
                  }`}
                >
                  {b.stepLabel}
                </text>
              </g>
            );
          })}

          {/* Shaded area + line */}
          {areaPath && <path d={areaPath} fill="url(#simGrad)" />}
          {mainPath && (
            <path
              d={mainPath}
              fill="none"
              stroke="#059669"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Dashed reference line to right axis */}
          <line
            x1={headX}
            x2={W - padR}
            y1={headY}
            y2={headY}
            stroke="#10b981"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          {/* Right-axis price pill */}
          <rect x={W - padR + 4} y={headY - 9} width={44} height={18} rx="5" fill="#059669" />
          <text
            x={W - padR + 26}
            y={headY + 3}
            textAnchor="middle"
            className="fill-white text-[9px] font-bold num"
          >
            {Math.round(mainVal).toLocaleString("en-IN")}
          </text>

          {/* Glowing halo dot */}
          <circle cx={headX} cy={headY} r="9" fill="#10b981" fillOpacity="0.22" />
          <circle cx={headX} cy={headY} r="4" fill="#059669" stroke="#fff" strokeWidth="1.5" />
        </svg>

        {/* Floating Callout */}
        {isBeatFinished && currentBeatObj.callout && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-1 w-fit rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-rose-600 shadow-xs"
          >
            {currentBeatObj.callout}
          </motion.div>
        )}

        {/* Synchronized Mini Sub-Chart */}
        <div className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5">
          <div className="mb-0.5 flex items-center justify-between text-[10px] text-[var(--fg-muted)]">
            <span>{params.subLabel}</span>
            <span className={`num font-bold ${subVal >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
              {subPrefix}
              {subVal.toLocaleString("en-IN", { maximumFractionDigits: 1 })}
              {subSuffix}
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${subH}`} className="h-11 w-full overflow-visible">
            <line x1={padL} x2={W - padR} y1={subZeroY} y2={subZeroY} stroke="rgba(15,23,42,0.1)" />
            {subArea && (
              <path d={subArea} fill={subVal >= 0 ? "rgba(5,150,105,0.16)" : "rgba(220,38,38,0.16)"} />
            )}
            {subPath && (
              <path
                d={subPath}
                fill="none"
                stroke={subVal >= 0 ? "#059669" : "#dc2626"}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
            <circle
              cx={headX}
              cy={toSubY(subVal)}
              r="3"
              fill={subVal >= 0 ? "#059669" : "#dc2626"}
            />
          </svg>
        </div>
      </div>

      {/* Bottom Live Comparison Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5">
          <div className="text-[11px] text-[var(--fg-muted)]">{params.leftCardTitle}</div>
          <div className="num mt-0.5 text-sm font-bold text-[var(--fg)]">
            {mainPrefix}
            {Math.round(mainVal).toLocaleString("en-IN")}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5">
          <div className="text-[11px] text-[var(--fg-muted)]">{params.rightCardTitle}</div>
          <div
            className={`num mt-0.5 text-sm font-bold ${
              subVal >= 0 ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {subPrefix}
            {subVal.toLocaleString("en-IN", { maximumFractionDigits: 1 })}
            {subSuffix}
          </div>
        </div>
      </div>
    </div>
  );
}
