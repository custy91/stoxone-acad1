"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Edit3,
  PlusCircle,
  RefreshCw,
  Shield,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { StoxNewsArticle, StoxNewsSentiment } from "@/lib/stoxnews/types";

interface AdminOverview {
  config: {
    aiEnabled: boolean;
    lowImpactMax: number;
    highImpactMin: number;
    lastCollectedAt: string | null;
    totalRuns: number;
    failedRuns: number;
  };
  stats: {
    total: number;
    published: number;
    pending: number;
    rejected: number;
    views: number;
    shares: number;
    fundamentalClicks: number;
  };
  topViewed: StoxNewsArticle[];
  articles: StoxNewsArticle[];
}

interface Props {
  onDataChanged: () => void;
}

export function AdminPanel({ onDataChanged }: Props) {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [editing, setEditing] = useState<StoxNewsArticle | null>(null);
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState("Banking, Defence, IT, Pharma");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stoxnews/admin/overview");
      if (res.ok) setData(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (payload: Record<string, unknown>, toast: string) => {
    const res = await fetch("/api/stoxnews/admin/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setMsg(toast);
      setTimeout(() => setMsg(""), 2500);
      await load();
      onDataChanged();
    }
  };

  if (loading || !data) {
    return (
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--fg-muted)]">
        Loading StoxNews Admin Control Center...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            <Shield className="size-3.5" />
            Admin Panel · News, AI &amp; Daily Content Control
          </span>
          <h2 className="mt-1 text-xl font-bold text-[var(--fg)]">StoxNews Editorial &amp; AI Operations</h2>
        </div>
        <button
          type="button"
          onClick={async () => {
            await fetch("/api/stoxnews/refresh", { method: "POST" });
            setMsg("Collected & processed live RSS feeds!");
            await load();
            onDataChanged();
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 py-2 text-xs font-bold text-white hover:brightness-95"
        >
          <RefreshCw className="size-3.5" />
          Run AI Collector Now
        </button>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800">
          {msg}
        </div>
      )}

      {/* Analytics Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {[
          { label: "Total Collected", val: data.stats.total },
          { label: "Published", val: data.stats.published },
          { label: "Needs Review", val: data.stats.pending },
          { label: "Rejected", val: data.stats.rejected },
          { label: "Article Views", val: data.stats.views },
          { label: "Shares", val: data.stats.shares },
          { label: "StoxDNA Clicks", val: data.stats.fundamentalClicks },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 text-center"
          >
            <div className="num text-xl font-bold text-[var(--fg)]">{k.val}</div>
            <div className="text-[11px] font-semibold text-[var(--fg-muted)]">{k.label}</div>
          </div>
        ))}
      </div>

      {/* AI Thresholds & Daily Slot Generators */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
          <h3 className="text-sm font-bold text-[var(--fg)]">AI Scoring Thresholds &amp; Pipeline</h3>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <label className="flex flex-col gap-1">
              <span className="text-[var(--fg-muted)]">AI Enabled</span>
              <button
                type="button"
                onClick={() =>
                  act({ action: "update_config", aiEnabled: !data.config.aiEnabled }, "Toggled AI pipeline")
                }
                className={`rounded-lg px-3 py-1.5 font-bold ${
                  data.config.aiEnabled ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700"
                }`}
              >
                {data.config.aiEnabled ? "Enabled" : "Paused"}
              </button>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[var(--fg-muted)]">Low Max (&le;)</span>
              <input
                type="number"
                defaultValue={data.config.lowImpactMax}
                onBlur={(e) =>
                  act({ action: "update_config", lowImpactMax: Number(e.target.value) }, "Updated Low threshold")
                }
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 font-semibold"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[var(--fg-muted)]">High Min (&ge;)</span>
              <input
                type="number"
                defaultValue={data.config.highImpactMin}
                onBlur={(e) =>
                  act({ action: "update_config", highImpactMin: Number(e.target.value) }, "Updated High threshold")
                }
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 font-semibold"
              />
            </label>
          </div>
          <div className="text-[11px] text-[var(--fg-muted)]">
            Pipeline Runs: {data.config.totalRuns} · Failures: {data.config.failedRuns} · Last Run:{" "}
            {data.config.lastCollectedAt ? new Date(data.config.lastCollectedAt).toLocaleTimeString("en-IN") : "Never"}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
          <h3 className="text-sm font-bold text-[var(--fg)]">Daily Briefing &amp; Poll Generator</h3>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { slot: "morning", label: "Gen Morning (8:30)" },
                { slot: "midday", label: "Gen Midday (12:30)" },
                { slot: "closing", label: "Gen Closing (16:00)" },
                { slot: "evening_radar", label: "Gen Radar (18:00)" },
              ] as const
            ).map((b) => (
              <button
                key={b.slot}
                type="button"
                onClick={() => act({ action: "generate_slot", slot: b.slot }, `Generated ${b.slot} briefing`)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--brand)]"
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <input
              type="text"
              value={pollQuestion}
              onChange={(e) => setPollQuestion(e.target.value)}
              placeholder="New poll question (e.g. Best sector tomorrow?)"
              className="min-w-[200px] flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1.5 text-xs"
            />
            <input
              type="text"
              value={pollOptions}
              onChange={(e) => setPollOptions(e.target.value)}
              placeholder="Comma-separated options"
              className="w-48 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1.5 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!pollQuestion.trim()) return;
                act(
                  {
                    action: "create_poll",
                    question: pollQuestion.trim(),
                    options: pollOptions.split(",").map((s) => s.trim()).filter(Boolean),
                  },
                  "Created new Market Pulse poll!"
                );
                setPollQuestion("");
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--fg)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--brand)]"
            >
              <PlusCircle className="size-3.5" />
              Add Poll
            </button>
          </div>
        </div>
      </div>

      {/* Inline Article Editor */}
      {editing && (
        <div className="rounded-2xl border-2 border-[var(--brand)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--fg)]">Edit Article &amp; AI Assessment</h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              Cancel
            </button>
          </div>
          <div className="mt-3 flex flex-col gap-3 text-xs">
            <input
              type="text"
              value={editing.headline}
              onChange={(e) => setEditing({ ...editing, headline: e.target.value })}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2 font-semibold"
            />
            <textarea
              rows={2}
              value={editing.aiSummary}
              onChange={(e) => setEditing({ ...editing, aiSummary: e.target.value })}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2"
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2">
                <span>Impact Score:</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={editing.impactScore}
                  onChange={(e) => setEditing({ ...editing, impactScore: Number(e.target.value) })}
                  className="w-20 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1"
                />
              </label>
              <label className="flex items-center gap-2">
                <span>Sentiment:</span>
                <select
                  value={editing.sentiment}
                  onChange={(e) => setEditing({ ...editing, sentiment: e.target.value as StoxNewsSentiment })}
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1"
                >
                  <option value="Bullish">Bullish</option>
                  <option value="Bearish">Bearish</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </label>
              <button
                type="button"
                onClick={async () => {
                  await act(
                    {
                      action: "edit_article",
                      newsId: editing.id,
                      headline: editing.headline,
                      aiSummary: editing.aiSummary,
                      impactScore: editing.impactScore,
                      sentiment: editing.sentiment,
                    },
                    "Saved editorial changes"
                  );
                  setEditing(null);
                }}
                className="rounded-lg bg-[var(--brand)] px-4 py-1.5 font-bold text-white"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collected News Table */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
        <h3 className="mb-3 text-sm font-bold text-[var(--fg)]">Collected News Queue</h3>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
              <th className="py-2 pr-3 text-left">Headline</th>
              <th className="px-2 py-2 text-left">Category</th>
              <th className="px-2 py-2 text-center">Impact / Sent</th>
              <th className="px-2 py-2 text-center">Status</th>
              <th className="pl-2 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {data.articles.slice(0, 20).map((a) => (
              <tr key={a.id} className="hover:bg-[var(--surface-2)]">
                <td className="max-w-md py-2.5 pr-3 font-medium text-[var(--fg)]">
                  <div className="line-clamp-2">{a.headline}</div>
                  <div className="text-[10px] text-[var(--fg-muted)]">{a.source}</div>
                </td>
                <td className="px-2 py-2.5 text-[var(--fg-secondary)]">{a.category}</td>
                <td className="px-2 py-2.5 text-center">
                  <span className="font-bold">{a.impactScore}</span> · {a.sentiment}
                </td>
                <td className="px-2 py-2.5 text-center">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      a.status === "published"
                        ? "bg-emerald-50 text-emerald-700"
                        : a.status === "rejected"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="pl-2 py-2.5 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      title="Approve / Publish"
                      onClick={() => act({ action: "set_status", newsId: a.id, status: "published" }, "Published")}
                      className="rounded p-1 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Check className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Feature"
                      onClick={() => act({ action: "toggle_feature", newsId: a.id }, "Toggled featured")}
                      className={`rounded p-1 hover:bg-amber-50 ${
                        a.isFeatured ? "text-amber-600" : "text-slate-400"
                      }`}
                    >
                      <Star className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => setEditing(a)}
                      className="rounded p-1 text-sky-700 hover:bg-sky-50"
                    >
                      <Edit3 className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Reject"
                      onClick={() => act({ action: "set_status", newsId: a.id, status: "rejected" }, "Rejected")}
                      className="rounded p-1 text-amber-700 hover:bg-amber-50"
                    >
                      <XCircle className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => act({ action: "delete_article", newsId: a.id }, "Deleted")}
                      className="rounded p-1 text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
