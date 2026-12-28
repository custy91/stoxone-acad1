"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ValuationLabParams } from "@/lib/academy/types";

interface Props {
  params: ValuationLabParams;
  onTick: () => void;
  onWin: (slips: number) => void;
  won: boolean;
}

export function ValuationLabWidget({ params, onTick, onWin, won }: Props) {
  const [growth, setGrowth] = useState(params.growthStart);
  const [exitPe, setExitPe] = useState(params.peExitStart);

  const calc = useMemo(() => {
    const points: { year: number; price: number }[] = [];
    for (let y = 0; y <= params.years; y++) {
      const epsY = params.eps * Math.pow(1 + growth / 100, y);
      const pv = (epsY * exitPe) / Math.pow(1 + params.discountRate / 100, params.years - y);
      points.push({ year: y, price: pv });
    }
    const futureEps = params.eps * Math.pow(1 + growth / 100, params.years);
    const futurePrice = futureEps * exitPe;
    const intrinsic = futurePrice / Math.pow(1 + params.discountRate / 100, params.years);
    const mosPct = ((intrinsic - params.currentPrice) / intrinsic) * 100;
    return { futureEps, futurePrice, intrinsic, mosPct, points };
  }, [growth, exitPe, params]);

  const hitGoal = calc.mosPct >= params.targetMosPct;

  useEffect(() => {
    if (!won && hitGoal) {
      onWin(0);
    }
  }, [hitGoal, won, onWin]);

  // SVG chart coordinates (320 x 120)
  const W = 320;
  const H = 120;
  const padX = 24;
  const padY = 14;
  const maxVal = Math.max(calc.futurePrice, params.currentPrice * 1.4, 900);

  const toX = (y: number) => padX + (y / params.years) * (W - padX * 2);
  const toY = (v: number) => H - padY - (v / maxVal) * (H - padY * 2);

  const pathD = calc.points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${toX(pt.year).toFixed(1)} ${toY(pt.price).toFixed(1)}`)
    .join(" ");
  const cmpY = toY(params.currentPrice);

  return (
    <div className="flex flex-col gap-4" data-no-swipe="true">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <div>
            <div className="text-sm font-semibold text-[var(--fg)]">{params.company}</div>
            <div className="text-xs text-[var(--fg-muted)]">
              EPS: ₹{params.eps} · Discount Rate: {params.discountRate}% · {params.years}Y Horizon
            </div>
          </div>
          {(hitGoal || won) && (
            <motion.span
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
            >
              <CheckCircle2 className="size-3.5 text-emerald-600" /> Margin of Safety Met!
            </motion.span>
          )}
        </div>

        {/* Live Compounding & Intrinsic Value SVG Chart */}
        <div className="mb-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-32 w-full overflow-visible">
            {/* Market Price horizontal line */}
            <line
              x1={padX}
              x2={W - padX}
              y1={cmpY}
              y2={cmpY}
              stroke="#0284c7"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text x={W - padX} y={cmpY - 4} textAnchor="end" className="fill-sky-600 text-[9px] font-semibold">
              CMP ₹{params.currentPrice}
            </text>

            {/* Compounding curve */}
            <motion.path
              d={pathD}
              fill="none"
              stroke="#059669"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={false}
              animate={{ d: pathD }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
            />

            {/* Year dots */}
            {calc.points.map((pt) => (
              <circle
                key={pt.year}
                cx={toX(pt.year)}
                cy={toY(pt.price)}
                r={pt.year === 0 || pt.year === params.years ? 4 : 2.5}
                className="fill-emerald-600"
              />
            ))}

            <text x={padX} y={H - 2} className="fill-slate-500 text-[9px]">
              Today (₹{Math.round(calc.intrinsic)})
            </text>
            <text x={W - padX} y={H - 2} textAnchor="end" className="fill-slate-500 text-[9px]">
              Year {params.years} (₹{Math.round(calc.futurePrice)})
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-[var(--surface-2)] p-2.5">
            <div className="text-[10px] text-[var(--fg-muted)]">Intrinsic Value</div>
            <div className="num text-base font-bold text-[var(--brand)]">₹{Math.round(calc.intrinsic)}</div>
          </div>
          <div className="rounded-lg bg-[var(--surface-2)] p-2.5">
            <div className="text-[10px] text-[var(--fg-muted)]">Year {params.years} EPS</div>
            <div className="num text-base font-bold text-[var(--fg)]">₹{calc.futureEps.toFixed(1)}</div>
          </div>
          <div className="rounded-lg bg-[var(--surface-2)] p-2.5">
            <div className="text-[10px] text-[var(--fg-muted)]">Margin of Safety</div>
            <div
              className={`num text-base font-bold ${
                calc.mosPct >= params.targetMosPct
                  ? "text-emerald-600"
                  : calc.mosPct >= 0
                  ? "text-amber-600"
                  : "text-rose-600"
              }`}
            >
              {calc.mosPct.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-[var(--fg-secondary)]">Expected Annual EPS Growth</span>
            <span className="num font-bold text-[var(--fg)]">{growth}%</span>
          </div>
          <input
            type="range"
            min={6}
            max={28}
            step={1}
            value={growth}
            onChange={(e) => {
              onTick();
              setGrowth(Number(e.target.value));
            }}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--surface-3)] accent-[var(--brand)]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-[var(--fg-secondary)]">Conservative Exit P/E (Year {params.years})</span>
            <span className="num font-bold text-[var(--fg)]">{exitPe}×</span>
          </div>
          <input
            type="range"
            min={12}
            max={40}
            step={1}
            value={exitPe}
            onChange={(e) => {
              onTick();
              setExitPe(Number(e.target.value));
            }}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--surface-3)] accent-[var(--brand)]"
          />
        </div>
      </div>

      <p className="text-xs text-[var(--fg-muted)]">{params.goalText}</p>
    </div>
  );
}
