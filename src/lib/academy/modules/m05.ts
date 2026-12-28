import { ModuleClass } from "../types";

export const MODULE_5: ModuleClass = {
  n: 5,
  level: 2,
  levelLabel: "Intermediate",
  title: "Stock Discovery & Screening",
  short: "Stock Screening",
  blurb: "Screener.in & Chartink filters, NSE lists, consistent sales/profit growth, high ROCE, rising OPM, promoter buying & workflows.",
  topicsCount: 16,
  syllabusTopics: [
    "What is stock screening?",
    "Understanding screener filters",
    "How to use Screener.in",
    "Chartink fundamental filters",
    "Understanding NSE stock lists",
    "Consistent sales growth",
    "Consistent profit growth",
    "High ROCE & ROE screens",
    "Low-debt companies",
    "Increasing operating margins",
    "Positive free cash flow",
    "Improving quarterly results",
    "Rising promoter ownership",
    "Low institutional ownership",
    "Custom screening queries",
    "Daily & weekly discovery workflow",
  ],
  practical: "Build 5 custom stock screeners and generate a shortlist of 20 NSE/BSE companies.",
  points: [
    "Screeners filter 4,000+ NSE/BSE stocks down to 15–30 high-probability candidates in seconds.",
    "Use Screener.in for multi-year fundamentals and Chartink for quarterly/price-volume + fundamental scans.",
    "Under-owned gems often show high ROCE, rising promoter stake, improving quarterly results, and low institutional ownership.",
    "A screener only builds your shortlist — annual reports and concalls build your conviction.",
  ],
  cheatSheet: {
    formulas: [
      {
        name: "Core Quality Compounder Query (Screener.in)",
        expr: "ROCE > 20 AND Sales growth 5Years > 15 AND Debt to equity < 0.5 AND Promoter holding > 40",
        note: "Paste directly into Screener.in",
      },
      {
        name: "Early Discovery Query (Under-Owned Growth)",
        expr: "OPM > OPM preceding year AND YOY Quarterly profit growth > 25 AND FII holding + DII holding < 10",
        note: "Finds emerging firms before institutions crowd in",
      },
    ],
    checklist: [
      "Always include Cash Flow (CFO/PAT > 0.8 or FCF > 0) to filter out paper profits.",
      "Run a weekly screen for improving quarterly results + rising promoter ownership.",
    ],
  },
  lessons: [
    {
      title: "Screener.in, Chartink & NSE Stock Lists",
      cards: [
        {
          id: "m5-screener-query",
          title: "Building Custom Screener.in Queries",
          body: [
            "There are over 4,000 companies listed on NSE and BSE — reading them one by one is impossible. Stock screening lets you write logical rules (using Screener.in for multi-year fundamentals or Chartink for quarterly/price+fundamental scans) to narrow the entire market down to 15–30 high-probability candidates in seconds.",
            "The secret to a great screener is stacking 4 independent pillars: Profitability (ROCE > 20%), Growth (5Y Sales & Profit Growth > 15%), Balance-Sheet Safety (Debt/Equity < 0.5), and Cash Reality (CFO/PAT > 0.8).",
          ],
          deeper: {
            more: [
              "Never set your filters too tight on the first pass (e.g., 5 filters at extreme levels) or you'll miss great turnarounds or companies temporarily investing in capex.",
            ],
          },
          key: "Great screeners stack Quality + Growth + Cash Conversion + Low Debt.",
          reveal: "You filtered out debt-heavy and slow-growing companies, isolating clean compounders.",
          game: {
            type: "screener-lab",
            goal: "Tune the 4 fundamental filters to isolate high-ROCE, low-debt, fast-growing companies (≤ 4 stocks).",
            hints: ["Set Min ROCE ≥ 22%, Min 5Y Sales Growth ≥ 15%, Max Debt/Equity ≤ 0.5, and Min Promoter % ≥ 35%."],
            params: {
              prompt: "Adjust the Screener filters to narrow down to high-quality growth compounders:",
              goalText: "Shortlist ≤ 4 stocks with ROCE ≥ 22%, Sales Growth ≥ 15%, D/E ≤ 0.5, Promoter ≥ 35%",
              targetSymbols: ["BEL", "TRENT", "KPITTECH", "DEEPAKNTR"],
              filters: [
                { id: "roce", label: "Min ROCE", op: ">=", min: 0, max: 40, step: 2, start: 10, unit: "%" },
                { id: "salesGrowth5Y", label: "Min 5Y Sales Growth", op: ">=", min: 0, max: 35, step: 5, start: 5, unit: "%" },
                { id: "debtToEquity", label: "Max Debt / Equity", op: "<=", min: 0, max: 5, step: 0.25, start: 2, unit: "×" },
                { id: "promoterPct", label: "Min Promoter Holding", op: ">=", min: 0, max: 70, step: 5, start: 10, unit: "%" },
              ],
            },
          },
        },
        {
          id: "m5-early-discovery-filters",
          title: "Finding Under-Owned & Improving Quarterly Stocks",
          body: [
            "If you want to find future winners *before* they become popular on business TV, look for stocks where fundamentals are turning upward while institutional ownership is still low.",
            "Specifically, screen for three signals together: (1) Improving quarterly profit & sales growth, (2) Expanding Operating Profit Margin (OPM > preceding year OPM), and (3) Low FII + DII holding (<10%) paired with steady or rising Promoter holding.",
          ],
          deeper: {
            more: [
              "Once a small-cap crosses ₹2,000–5,000 Cr Market Cap with 2–3 strong quarters, domestic Mutual Funds start initiating coverage — creating a multi-year institutional buying tailwind.",
            ],
          },
          key: "Low institutional ownership + accelerating quarterly margins = early discovery edge.",
          reveal: "You spotted the under-owned emerging compounder before institutional crowding.",
          game: {
            type: "tap-select",
            goal: "Tap the 2 Screener filters that best help discover emerging stocks BEFORE institutions crowd in.",
            hints: ["Look for improving quarterly margins and low FII/DII ownership paired with promoter buying."],
            params: {
              prompt: "Select the 2 early-discovery screener filters:",
              requiredCount: 2,
              items: [
                {
                  id: "qtr",
                  title: "YOY Quarterly Profit Growth > 25% & Rising OPM",
                  metric: "Momentum",
                  tag: "Quarterly",
                  detail: "Catches earnings inflection right as margins expand.",
                  isTarget: true,
                  reason: "Correct! Quarterly margin expansion is an early sign of business inflection.",
                },
                {
                  id: "under",
                  title: "FII + DII < 10% & Rising Promoter Stake",
                  metric: "Under-Owned",
                  tag: "Ownership",
                  detail: "Promoter buying while institutions haven't noticed yet.",
                  isTarget: true,
                  reason: "Correct! Low institutional ownership leaves room for future re-rating.",
                },
                {
                  id: "n50",
                  title: "Only Nifty 50 Stocks with Market Cap > ₹2 Lakh Cr",
                  metric: "Crowded",
                  tag: "Large-cap",
                  detail: "Tracked by 40+ analysts already.",
                  isTarget: false,
                  reason: "Mega-caps are already heavily researched and widely owned.",
                },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Daily & Weekly Stock Discovery Workflow",
      cards: [
        {
          id: "m5-workflow-sort",
          title: "Building a Daily & Weekly Discovery Routine",
          body: [
            "A screener is only a funnel — never buy a stock solely because it passed a Screener.in query! Screening can't read auditor notes, concall tone, or customer concentration.",
            "Build a disciplined weekly routine: run 4–5 saved screens every weekend (Quality Compounders, Quarterly Turnarounds, Cash-Rich Small-caps, High-OPM Movers), shortlist 3–5 fresh names, and then do deep manual research on their filings.",
          ],
          deeper: {
            more: [
              "Keep a simple research tracker (Company, Screen Passed, Date, Key Thesis, Red Flags Checked, Status) so your shortlist compounds over time.",
            ],
          },
          key: "Screeners generate the shortlist; manual research builds conviction.",
          reveal: "You structured a repeatable weekly discovery workflow.",
          game: {
            type: "order-sequence",
            goal: "Put the 4-stage Stock Discovery Pipeline in the exact chronological order.",
            hints: ["Screen first -> Check governance/cash -> Read filings/concalls -> Value & Watchlist."],
            params: {
              prompt: "Order the professional stock-discovery workflow from first step to final step:",
              steps: [
                { id: "w1", label: "Run Screener.in Query", hint: "Filter 4,000+ stocks down to 20 names" },
                { id: "w2", label: "Quick Cash & Governance Check", hint: "Verify CFO/PAT ≥ 0.8 and 0% Pledge" },
                { id: "w3", label: "Read Annual Report & Concalls", hint: "Understand moat, capex & guidance" },
                { id: "w4", label: "Estimate Intrinsic Value & Watchlist", hint: "Wait for Margin of Safety to buy" },
              ],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "Why should you include CFO/PAT or Free Cash Flow in a growth screener?",
      options: [
        "To eliminate companies funding growth with excessive debt or uncollected credit sales",
        "To increase the number of results",
        "Because SEBI mandates it",
      ],
      a: 0,
      explain: "Growth without cash flow or with heavy debt often ends in shareholder dilution or distress.",
    },
    {
      q: "Which ownership pattern often signals an undiscovered emerging company?",
      options: ["Low FII/DII (<10%) + rising promoter stake", "95% retail ownership + 0% promoter", "100% pledged promoter stake"],
      a: 0,
      explain: "Rising promoter conviction paired with low institutional crowding offers re-rating potential.",
    },
  ],
};
