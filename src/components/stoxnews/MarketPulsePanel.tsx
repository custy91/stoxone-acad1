"use client";

import { useState } from "react";
import { AlertCircle, BarChart3, CheckCircle2, Share2, Users } from "lucide-react";
import { MarketPoll } from "@/lib/stoxnews/types";

interface Props {
  polls: MarketPoll[];
  clientId: string;
  onVoteSuccess: (updated: MarketPoll) => void;
}

export function MarketPulsePanel({ polls, clientId, onVoteSuccess }: Props) {
  const [votingId, setVotingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const castVote = async (pollId: string, optionId: string) => {
    setVotingId(pollId);
    try {
      const res = await fetch("/api/stoxnews/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollId, optionId, clientId }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.poll) onVoteSuccess(data.poll);
      }
    } finally {
      setVotingId(null);
    }
  };

  const sharePoll = (poll: MarketPoll) => {
    const total = poll.options.reduce((s, o) => s + o.votes, 0);
    const lines = poll.options.map(
      (o) => `${o.label}: ${total ? Math.round((o.votes / total) * 100) : 0}%`
    );
    const text = `StoxNews Market Pulse: ${poll.question}\n${lines.join(" | ")} (${total} votes)`;
    navigator.clipboard?.writeText(text);
    setCopiedId(poll.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const primaryPoll = polls[0];
  const primaryTotal = primaryPoll ? primaryPoll.options.reduce((s, o) => s + o.votes, 0) : 0;
  const primaryBull = primaryPoll?.options.find((o) => o.label.toLowerCase().includes("bull"))?.votes ?? 0;
  const primaryBear = primaryPoll?.options.find((o) => o.label.toLowerCase().includes("bear"))?.votes ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              <Users className="size-3.5" />
              Market Pulse · People&apos;s Opinion
            </span>
            <h2 className="mt-1 text-xl font-bold text-[var(--fg)]">
              Community Market Sentiment Dashboard
            </h2>
          </div>

          {primaryPoll && (
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700">
                Bullish: {primaryTotal ? Math.round((primaryBull / primaryTotal) * 100) : 0}%
              </span>
              <span className="rounded-full bg-rose-50 px-3 py-1 font-bold text-rose-700">
                Bearish: {primaryTotal ? Math.round((primaryBear / primaryTotal) * 100) : 0}%
              </span>
            </div>
          )}
        </div>

        <p className="mt-2 flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
          <AlertCircle className="size-4 shrink-0 text-amber-700" />
          Community sentiment reflects retail reader opinion only — do not confuse crowd polls with fundamental research or market forecasts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {polls.map((poll) => {
          const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
          const userChoice = poll.voters?.[clientId];

          return (
            <div
              key={poll.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--fg-muted)]">
                  <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 font-bold uppercase text-[var(--brand)]">
                    {poll.pollType.replace(/_/g, " ")}
                  </span>
                  <span>{poll.date}</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[var(--fg)]">{poll.question}</h3>
              </div>

              <div className="flex flex-col gap-2.5">
                {poll.options.map((opt) => {
                  const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                  const isMine = userChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={!!userChoice || votingId === poll.id}
                      onClick={() => castVote(poll.id, opt.id)}
                      className={`relative overflow-hidden rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                        isMine
                          ? "border-[var(--brand)] bg-[var(--brand-soft)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-2)] hover:border-[var(--brand)]"
                      } disabled:cursor-default`}
                    >
                      <div
                        className="absolute inset-y-0 left-0 bg-emerald-500/10 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                      <div className="relative flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[var(--fg)]">
                          {isMine && <CheckCircle2 className="size-3.5 text-[var(--brand)]" />}
                          {opt.label}
                        </span>
                        <span className="num font-bold text-[var(--fg-secondary)]">
                          {pct}% ({opt.votes})
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1">
                  <BarChart3 className="size-3.5" />
                  <strong className="num text-[var(--fg)]">{totalVotes}</strong> participants
                </span>
                <button
                  type="button"
                  onClick={() => sharePoll(poll)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--brand)] hover:underline"
                >
                  <Share2 className="size-3.5" />
                  {copiedId === poll.id ? "Copied results!" : "Share Poll"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
