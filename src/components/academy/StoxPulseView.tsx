"use client";

import { useState } from "react";
import { BarChart2, ExternalLink, Layers, Zap } from "lucide-react";

type PulseTab = "order-block" | "smart" | "sector";

export function StoxPulseView() {
  const [tab, setTab] = useState<PulseTab>("order-block");

  const iframeSrc =
    tab === "order-block"
      ? "/marketlab/"
      : tab === "smart"
      ? "/smart.html"
      : "/sector.html";

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5">
      {/* Clean Tab Switcher Only */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "order-block", label: "Order Block", icon: <Layers className="size-3.5" /> },
              { id: "smart", label: "Smart Money", icon: <Zap className="size-3.5" /> },
              { id: "sector", label: "Money Flow (Sector Map)", icon: <BarChart2 className="size-3.5" /> },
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

        <a
          href={iframeSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--fg)] hover:border-[var(--brand)]"
        >
          Open Fullscreen
          <ExternalLink className="size-3.5" />
        </a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xs">
        <iframe
          key={iframeSrc}
          src={iframeSrc}
          title="StoxPulse"
          className="h-[80vh] min-h-[660px] w-full border-0"
        />
      </div>
    </div>
  );
}
