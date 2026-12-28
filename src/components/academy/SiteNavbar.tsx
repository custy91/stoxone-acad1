"use client";

import { useState } from "react";
import {
  Activity,
  Dna,
  GraduationCap,
  Menu,
  Newspaper,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";

export type NavSection =
  | "stoxpulse"
  | "stoxtalks"
  | "stoxlearn"
  | "stoxdna"
  | "stoxadvice"
  | "stoxnews"
  | "other";

interface SiteNavbarProps {
  active: NavSection;
  onGoStoxPulse: () => void;
  onGoStoxTalks: () => void;
  onGoStoxLearn: () => void;
  onGoStoxDna: () => void;
  onGoStoxAdvice: () => void;
  onGoStoxNews: () => void;
}

export function SiteNavbar({
  active,
  onGoStoxPulse,
  onGoStoxTalks,
  onGoStoxLearn,
  onGoStoxDna,
  onGoStoxAdvice,
  onGoStoxNews,
}: SiteNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: NavSection;
    label: string;
    icon: React.ReactNode;
    badge?: string;
    onClick: () => void;
  }[] = [
    {
      id: "stoxpulse",
      label: "StoxPulse",
      icon: <Activity className="size-4" />,
      onClick: onGoStoxPulse,
    },
    {
      id: "stoxtalks",
      label: "StoxTalks",
      icon: <Newspaper className="size-4" />,
      onClick: onGoStoxTalks,
    },
    {
      id: "stoxlearn",
      label: "StoxLearn",
      icon: <GraduationCap className="size-4" />,
      onClick: onGoStoxLearn,
    },
    {
      id: "stoxdna",
      label: "StoxDNA",
      icon: <Dna className="size-4" />,
      onClick: onGoStoxDna,
    },
    {
      id: "stoxadvice",
      label: "StoxAdvice",
      icon: <ShieldCheck className="size-4" />,
      badge: "Upcoming",
      onClick: onGoStoxAdvice,
    },
    {
      id: "stoxnews",
      label: "StoxNews",
      icon: <Zap className="size-4" />,
      onClick: onGoStoxNews,
    },
  ];

  const handleMobileNav = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleMobileNav(onGoStoxLearn)}
          className="flex shrink-0 items-center gap-3 text-left transition-opacity hover:opacity-85"
        >
          <img
            src="/stoxone-main-logo.svg"
            alt="StoxOne"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </button>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[var(--brand)] text-white shadow-xs"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:bg-[var(--surface-2)]"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 shadow-lg lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileNav(item.onClick)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[var(--brand)] text-white"
                      : "bg-[var(--surface-2)] text-[var(--fg)] hover:bg-[var(--brand-soft)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
