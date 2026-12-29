"use client";

import { useCallback, useEffect, useState } from "react";
import { getModule, MODULES } from "@/lib/academy/curriculum";
import { CheatSheetView } from "./CheatSheetView";
import { CourseCatalogView } from "./CourseCatalogView";
import { CoursePathView } from "./CoursePathView";
import { GlossaryView } from "./GlossaryView";
import { HomeView } from "./HomeView";
import { MarketTalksView } from "./MarketTalksView";
import { SlidePlayerView } from "./SlidePlayerView";
import { NavSection, SiteNavbar } from "./SiteNavbar";
import { StoxAdviceView } from "./StoxAdviceView";
import { StoxDnaView } from "./StoxDnaView";
import { StoxPulseView } from "./StoxPulseView";
import { StoxNewsView } from "../stoxnews/StoxNewsView";

type RouteState =
  | { kind: "home" }
  | { kind: "catalog" }
  | { kind: "map" }
  | { kind: "stoxpulse" }
  | { kind: "stoxadvice" }
  | { kind: "stoxnews" }
  | { kind: "market-talks" }
  | { kind: "stoxdna"; symbol?: string }
  | { kind: "slide"; c: number; i: number }
  | { kind: "quiz"; c: number }
  | { kind: "notes"; c: number }
  | { kind: "glossary"; q: string };

function parseLocation(): RouteState {
  if (typeof window === "undefined") return { kind: "home" };
  const sp = new URLSearchParams(window.location.search);
  const view = sp.get("view");
  if (view === "glossary") return { kind: "glossary", q: sp.get("q") ?? "" };
  if (view === "stoxlearn") return { kind: "catalog" };
  if (view === "stoxpulse") return { kind: "stoxpulse" };
  if (view === "stoxadvice") return { kind: "stoxadvice" };
  if (view === "stoxnews") return { kind: "stoxnews" };
  if (view === "market-talks" || view === "stoxtalks") return { kind: "market-talks" };
  if (view === "stoxdna") return { kind: "stoxdna", symbol: sp.get("symbol") ?? undefined };

  const c = Number(sp.get("c"));
  const mod = Number.isInteger(c) ? getModule(c) : undefined;
  if (!mod) {
    if (sp.get("course") === "fundamental-stock-finder") return { kind: "map" };
    return { kind: "home" };
  }

  if (view === "notes") return { kind: "notes", c };

  const s = sp.get("s");
  if (s === "quiz") return { kind: "quiz", c };
  const parsed = Number.parseInt(s ?? "", 10);
  const i = Number.isFinite(parsed) ? Math.max(0, parsed - 1) : 0;
  return { kind: "slide", c, i };
}

function buildSearch(route: RouteState): string {
  const sp = new URLSearchParams();
  switch (route.kind) {
    case "home":
      return "";
    case "catalog":
      sp.set("view", "stoxlearn");
      return `?${sp.toString()}`;
    case "map":
      sp.set("course", "fundamental-stock-finder");
      return `?${sp.toString()}`;
    case "stoxpulse":
      sp.set("view", "stoxpulse");
      return `?${sp.toString()}`;
    case "stoxadvice":
      sp.set("view", "stoxadvice");
      return `?${sp.toString()}`;
    case "stoxnews":
      sp.set("view", "stoxnews");
      return `?${sp.toString()}`;
    case "market-talks":
      sp.set("view", "stoxtalks");
      return `?${sp.toString()}`;
    case "stoxdna":
      sp.set("view", "stoxdna");
      if (route.symbol) sp.set("symbol", route.symbol);
      return `?${sp.toString()}`;
    case "slide":
      sp.set("c", String(route.c));
      sp.set("s", String(route.i + 1));
      return `?${sp.toString()}`;
    case "quiz":
      sp.set("c", String(route.c));
      sp.set("s", "quiz");
      return `?${sp.toString()}`;
    case "notes":
      sp.set("c", String(route.c));
      sp.set("view", "notes");
      return `?${sp.toString()}`;
    case "glossary":
      sp.set("view", "glossary");
      if (route.q) sp.set("q", route.q);
      return `?${sp.toString()}`;
  }
}

export function AcademyApp() {
  const [route, setRoute] = useState<RouteState>({ kind: "home" });

  useEffect(() => {
    setRoute(parseLocation());
    const onPop = () => setRoute(parseLocation());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((next: RouteState, replace = false) => {
    setRoute(next);
    const url = `${window.location.pathname}${buildSearch(next)}`;
    if (replace) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
      window.scrollTo(0, 0);
    }
  }, []);

  const showNavbar = route.kind !== "slide" && route.kind !== "quiz";
  const activeNav: NavSection =
    route.kind === "home"
      ? "home"
      : route.kind === "catalog" || route.kind === "map"
      ? "stoxlearn"
      : route.kind === "stoxpulse"
      ? "stoxpulse"
      : route.kind === "stoxadvice"
      ? "stoxadvice"
      : route.kind === "stoxnews"
      ? "stoxnews"
      : route.kind === "market-talks"
      ? "stoxtalks"
      : route.kind === "stoxdna"
      ? "stoxdna"
      : "other";

  return (
    <div className="flex min-h-screen flex-col">
      {showNavbar && (
        <SiteNavbar
          active={activeNav}
          onGoHome={() => navigate({ kind: "home" })}
          onGoStoxPulse={() => navigate({ kind: "stoxpulse" })}
          onGoStoxTalks={() => navigate({ kind: "market-talks" })}
          onGoStoxLearn={() => navigate({ kind: "catalog" })}
          onGoStoxDna={() => navigate({ kind: "stoxdna" })}
          onGoStoxAdvice={() => navigate({ kind: "stoxadvice" })}
          onGoStoxNews={() => navigate({ kind: "stoxnews" })}
        />
      )}
      <div className="flex-1">{renderView()}</div>
      <footer className="mt-10 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-5 text-center text-[11px] leading-relaxed text-[var(--fg-muted)]">
        <div className="mx-auto max-w-4xl">
          <strong>Disclaimer:</strong> StoxOne Academy, StoxTalks, and StoxDNA are strictly for
          educational and informational purposes only and do not constitute SEBI-registered
          investment advice, stock recommendations, or a solicitation to buy or sell securities.
          Market data is sourced from public NSE/BSE, Yahoo Finance, Screener.in, and Google News
          feeds; AI-generated insights should be independently verified before making any financial
          decision.
        </div>
      </footer>
    </div>
  );

  function renderView() {
    if (route.kind === "home") {
      return (
        <HomeView
          onGoStoxPulse={() => navigate({ kind: "stoxpulse" })}
          onGoStoxTalks={() => navigate({ kind: "market-talks" })}
          onGoStoxLearn={() => navigate({ kind: "catalog" })}
          onGoStoxDna={() => navigate({ kind: "stoxdna" })}
          onGoStoxAdvice={() => navigate({ kind: "stoxadvice" })}
          onGoStoxNews={() => navigate({ kind: "stoxnews" })}
        />
      );
    }

    if (route.kind === "stoxpulse") {
      return <StoxPulseView />;
    }

    if (route.kind === "stoxadvice") {
      return (
        <StoxAdviceView
          onOpenStoxDna={() => navigate({ kind: "stoxdna" })}
          onOpenStoxLearn={() => navigate({ kind: "catalog" })}
        />
      );
    }

    if (route.kind === "stoxnews") {
      return (
        <StoxNewsView
          onOpenStoxDna={(sym) => navigate({ kind: "stoxdna", symbol: sym })}
        />
      );
    }

    if (route.kind === "stoxdna") {
      return (
        <StoxDnaView
          initialSymbol={route.symbol}
          onSelectSymbol={(sym) => navigate({ kind: "stoxdna", symbol: sym ?? undefined })}
          onBack={() => navigate({ kind: "catalog" })}
          onOpenMarketTalks={() => navigate({ kind: "market-talks" })}
          onOpenGlossary={() => navigate({ kind: "glossary", q: "" })}
        />
      );
    }

    if (route.kind === "market-talks") {
      return (
        <MarketTalksView
          onBack={() => navigate({ kind: "catalog" })}
          onOpenStoxDna={() => navigate({ kind: "stoxdna" })}
          onOpenGlossary={() => navigate({ kind: "glossary", q: "" })}
        />
      );
    }

    if (route.kind === "glossary") {
      return (
        <GlossaryView
          initialQuery={route.q}
          onQueryChange={(q) => navigate({ kind: "glossary", q }, true)}
          onBack={() => navigate({ kind: "map" })}
          onOpenModule={(c) => navigate({ kind: "slide", c, i: 0 })}
        />
      );
    }

    if (route.kind === "notes") {
      const mod = getModule(route.c);
      if (mod) {
        return (
          <CheatSheetView
            mod={mod}
            onBack={() => navigate({ kind: "map" })}
            onOpenModule={() => navigate({ kind: "slide", c: mod.n, i: 0 })}
          />
        );
      }
    }

    if (route.kind === "slide" || route.kind === "quiz") {
      const mod = getModule(route.c);
      if (mod) {
        const totalCards = mod.lessons.reduce((a, l) => a + l.cards.length, 0);
        const idx = route.kind === "quiz" ? totalCards : Math.min(route.i, totalCards - 1);
        const nextMod = MODULES.find((m) => m.n > mod.n);

        return (
          <SlidePlayerView
            key={mod.n}
            mod={mod}
            nextMod={nextMod}
            index={idx}
            onGo={(nextIdx) =>
              navigate(
                nextIdx >= totalCards
                  ? { kind: "quiz", c: mod.n }
                  : { kind: "slide", c: mod.n, i: nextIdx }
              )
            }
            onFinish={() =>
              navigate(nextMod ? { kind: "slide", c: nextMod.n, i: 0 } : { kind: "map" })
            }
            onExit={() => navigate({ kind: "map" })}
            onNotes={() => navigate({ kind: "notes", c: mod.n })}
            onGlossary={() => navigate({ kind: "glossary", q: "" })}
          />
        );
      }
    }

    if (route.kind === "map") {
      return (
        <CoursePathView
          onBackToCatalog={() => navigate({ kind: "catalog" })}
          onOpenModule={(c, i = 0) => navigate({ kind: "slide", c, i })}
          onOpenNotes={(c) => navigate({ kind: "notes", c })}
          onOpenGlossary={() => navigate({ kind: "glossary", q: "" })}
          onOpenMarketTalks={() => navigate({ kind: "market-talks" })}
          onOpenStoxDna={() => navigate({ kind: "stoxdna" })}
        />
      );
    }

    return (
      <CourseCatalogView
        onOpenCourse={() => navigate({ kind: "map" })}
        onOpenGlossary={() => navigate({ kind: "glossary", q: "" })}
        onOpenMarketTalks={() => navigate({ kind: "market-talks" })}
        onOpenStoxDna={() => navigate({ kind: "stoxdna" })}
      />
    );
  }
}
