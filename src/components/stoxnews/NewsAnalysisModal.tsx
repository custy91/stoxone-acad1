"use client";

import { useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Newspaper,
  X,
} from "lucide-react";
import { StoxNewsArticle } from "@/lib/stoxnews/types";
import { trackStoxNewsEvent } from "@/lib/stoxnews/client";

interface Props {
  article: StoxNewsArticle;
  relatedArticles?: StoxNewsArticle[];
  isSaved: boolean;
  watchlist: string[];
  onToggleSave: (id: string) => void;
  onToggleWatchlist: (sym: string) => void;
  onSelectArticle?: (a: StoxNewsArticle) => void;
  onExploreStoxDna: (sym: string) => void;
  onClose: () => void;
}

export function NewsAnalysisModal({
  article,
  relatedArticles = [],
  isSaved,
  onToggleSave,
  onSelectArticle,
  onClose,
}: Props) {
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const [loadingBody, setLoadingBody] = useState(true);

  useEffect(() => {
    trackStoxNewsEvent("view", article.id);
    let cancelled = false;
    setLoadingBody(true);
    fetch(`/api/stoxnews/article?id=${encodeURIComponent(article.id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) {
          if (Array.isArray(d?.paragraphs) && d.paragraphs.length > 0) {
            setParagraphs(d.paragraphs);
          } else if (article.description) {
            setParagraphs([article.description]);
          } else {
            setParagraphs([article.aiSummary]);
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setParagraphs(article.description ? [article.description] : [article.aiSummary]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingBody(false);
      });
    return () => {
      cancelled = true;
    };
  }, [article]);

  const sentimentStyle =
    article.sentiment === "Bullish"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : article.sentiment === "Bearish"
      ? "bg-rose-50 text-rose-700 border-rose-200"
      : article.sentiment === "Mixed"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="my-4 w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-2)] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--brand)] px-2.5 py-0.5 font-bold text-white">
              {article.category}
            </span>
            <span className={`rounded-full border px-2.5 py-0.5 font-bold ${sentimentStyle}`}>
              {article.sentiment}
            </span>
            <span className="text-[var(--fg-muted)]">
              {new Date(article.publishedAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--fg)] hover:bg-[var(--brand-soft)]"
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="size-3.5 text-[var(--brand)]" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="size-3.5" />
                  Save
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-5 sm:p-6">
          {/* Headline & Source */}
          <div>
            <h2 className="text-xl font-bold leading-snug text-[var(--fg)] sm:text-2xl">
              {article.headline}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--fg-muted)]">
              <span>
                Source: <strong className="text-[var(--fg)]">{article.source}</strong>
              </span>
              {article.sectors.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)]"
                >
                  {s}
                </span>
              ))}
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--brand)] hover:underline"
              >
                Read Original Source
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          {/* Full News Article Body */}
          <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              <Newspaper className="size-4" />
              Full News Story
            </div>
            {loadingBody ? (
              <div className="py-4 text-xs text-[var(--fg-muted)]">
                Loading full news story...
              </div>
            ) : (
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-[var(--fg)]">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}
          </article>

          {/* Mentioned Stocks */}
          {article.affectedCompanies.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[var(--fg-muted)]">Stocks Mentioned:</span>
              {article.affectedCompanies.map((c) => (
                <span
                  key={c.symbol}
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-bold text-[var(--fg)]"
                >
                  {c.symbol} · <span className="font-normal text-[var(--fg-secondary)]">{c.name}</span>
                </span>
              ))}
            </div>
          )}

          {/* Related News Stories */}
          {relatedArticles.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                Related News
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {relatedArticles.slice(0, 4).map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectArticle?.(rel)}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left transition-colors hover:border-[var(--brand)]"
                  >
                    <div className="line-clamp-2 text-xs font-bold text-[var(--fg)]">{rel.headline}</div>
                    <div className="flex items-center justify-between text-[10px] text-[var(--fg-muted)]">
                      <span>{rel.source}</span>
                      <span className="font-semibold text-[var(--brand)]">{rel.sentiment}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
