import { ModuleClass } from "../types";

export const MODULE_11: ModuleClass = {
  n: 11,
  level: 4,
  levelLabel: "Expert",
  title: "Building Fundamental Stock-Finding Strategies",
  short: "Strategies",
  blurb: "Quality, Growth, Value, GARP, Turnarounds, Multi-factor scoring, sector rotation, backtesting & avoiding bias traps.",
  topicsCount: 16,
  syllabusTopics: [
    "Quality investing strategy",
    "Growth investing strategy",
    "Value investing strategy",
    "GARP strategy",
    "Earnings acceleration strategy",
    "High ROCE compounder strategy",
    "Low-debt growth strategy",
    "Turnaround company strategy",
    "Emerging small-cap strategy",
    "Promoter-led growth strategy",
    "Cash-flow-based selection",
    "Sector rotation through fundamentals",
    "Combining quality, growth & valuation",
    "Multi-factor selection model",
    "Backtesting strategies",
    "Avoiding survivorship & look-ahead bias",
  ],
  practical: "Build a custom fundamental stock-selection strategy and test it against historical data.",
  points: [
    "Different styles shine in different cycles: Quality, Growth, Value, GARP, Turnarounds, and Small-cap Compounders.",
    "A Multi-Factor Model combines Quality (ROCE) + Cash Conversion (CFO/PAT) + Growth + Reasonable Valuation (PEG/P/E).",
    "When backtesting, strictly avoid Survivorship Bias and Look-Ahead Bias.",
  ],
  cheatSheet: {
    formulas: [
      { name: "GARP Multi-Factor Rule", expr: "ROCE > 20% AND Profit Growth > 18% AND CFO/PAT > 0.85 AND PEG < 1.5", note: "Balances quality, cash & price" },
    ],
    checklist: [
      "Define entry rules, governance disqualifiers, and exit triggers in writing.",
      "Backtest using point-in-time historical data including delisted companies.",
    ],
  },
  lessons: [
    {
      title: "Investment Styles & Multi-Factor Stock Models",
      cards: [
        {
          id: "m11-styles-match",
          title: "Quality, Growth, Value, GARP & Turnarounds",
          body: [
            "Serious investors don't buy random stocks — they follow a clear, repeatable strategy suited to their temperament: Quality Investing (high ROCE compounders held for 10+ years), Growth Investing (25%+ earnings growers), Value Investing (buying below intrinsic value), GARP (Growth at a Reasonable Price), or Turnarounds (debt reduction + margin recovery).",
            "Understanding multiple styles also lets you recognise Sector Rotation through fundamentals — shifting toward sectors entering multi-year earnings upcycles.",
          ],
          deeper: {
            more: [
              "Write down your personal strategy rules on one page: what qualifies a stock, what disqualifies it, and what valuation multiple you refuse to cross.",
            ],
          },
          key: "Pick a style that matches your temperament and combines multiple independent factors.",
          reveal: "You matched each stock-selection strategy to its defining fundamental signature.",
          game: {
            type: "sort-match",
            goal: "Sort each stock profile into GARP Compounder vs Turnaround Strategy.",
            hints: ["GARP looks for steady high ROCE + growth at fair PEG; Turnaround looks for debt payoff & loss-to-profit inflection."],
            params: {
              prompt: "Classify each fundamental setup:",
              buckets: [
                { id: "garp", label: "GARP / Quality", desc: "High ROCE + reasonable PEG" },
                { id: "turn", label: "Turnaround", desc: "Debt cut + margin recovery" },
              ],
              items: [
                { id: "st1", label: "ROCE 28%, EPS growth 25%, PEG 1.2×", bucket: "garp" },
                { id: "st2", label: "New management cuts Debt 70% & swings from loss to profit", bucket: "turn" },
                { id: "st3", label: "Debt-free leader compounding FCF at 22%/yr", bucket: "garp" },
                { id: "st4", label: "Cyclical plant utilisation recovers from 40% to 80%", bucket: "turn" },
              ],
            },
          },
        },
        {
          id: "m11-garp-screener",
          title: "Building a Multi-Factor GARP + Cash Selection Model",
          body: [
            "Relying on just one ratio (like low P/E or high ROE) creates blind spots. A Multi-Factor Stock Selection Model scores companies across four independent pillars simultaneously: Quality (ROCE), Cash Conversion (CFO/PAT), Growth (5Y Sales & Profit CAGR), and Valuation (PEG / P/E).",
            "A company must pass minimum thresholds on all four pillars before entering your research pipeline.",
          ],
          deeper: {
            more: [
              "You can build a simple 100-point scoring sheet: 30 pts Quality/ROCE, 25 pts Growth, 25 pts Cash & Debt Safety, 20 pts Valuation & Governance.",
            ],
          },
          key: "Combining independent factors eliminates single-metric blind spots.",
          reveal: "You built a multi-factor GARP screen balancing quality, cash, and price.",
          game: {
            type: "screener-lab",
            goal: "Build a Multi-Factor GARP shortlist of ≤ 3 stocks with ROCE ≥ 22%, CFO/PAT ≥ 0.85×, and P/E ≤ 55×.",
            hints: ["Set Min ROCE ≥ 22%, Min CFO/PAT ≥ 0.85, Max P/E ≤ 55, and Min 5Y Sales Growth ≥ 15%."],
            params: {
              prompt: "Configure your Multi-Factor GARP model:",
              goalText: "Isolate ≤ 3 stocks passing Quality + Cash + Valuation",
              targetSymbols: ["BEL", "KPITTECH", "DEEPAKNTR"],
              filters: [
                { id: "roce", label: "Min ROCE", op: ">=", min: 10, max: 40, step: 2, start: 15, unit: "%" },
                { id: "cfoToPat", label: "Min CFO / PAT", op: ">=", min: 0.4, max: 1.1, step: 0.05, start: 0.5, unit: "×" },
                { id: "pe", label: "Max P/E", op: "<=", min: 20, max: 120, step: 5, start: 90, unit: "×" },
                { id: "salesGrowth5Y", label: "Min 5Y Sales Growth", op: ">=", min: 5, max: 35, step: 5, start: 10, unit: "%" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Backtesting & Bias Traps",
      cards: [
        {
          id: "m11-backtest-bias",
          title: "Avoiding Survivorship & Look-Ahead Bias",
          body: [
            "Before trusting a stock-selection strategy with real money, test it against historical Indian market data. However, two hidden traps ruin most backtests:",
            "(1) Survivorship Bias: testing only on companies that still exist in Nifty 500 today while ignoring companies that went bankrupt or delisted. (2) Look-Ahead Bias: simulating a buy on April 1 using FY25 annual numbers that weren't actually published until May 20.",
          ],
          deeper: {
            more: [
              "Always lag financial statement dates by 45–60 days after quarter-end in historical tests so you only use data that was genuinely public on the trade date.",
            ],
          },
          key: "Always test strategies using only data publicly available on the historical trade date.",
          reveal: "You caught both classic backtesting traps before risking real capital.",
          game: {
            type: "swipe-deck",
            goal: "Swipe each backtesting mistake into Survivorship Bias vs Look-Ahead Bias.",
            hints: ["Ignoring delisted stocks = Survivorship; using future results early = Look-Ahead."],
            params: {
              prompt: "Swipe left for Survivorship Bias, right for Look-Ahead Bias:",
              leftLabel: "Survivorship",
              rightLabel: "Look-Ahead",
              cards: [
                {
                  id: "b1",
                  title: "Testing 2015–2025 on today's Nifty 500 list only",
                  tag: "Universe Error",
                  detail: "Excludes companies that were dropped or went bust since 2015.",
                  answer: "left",
                  explain: "Excluding failed/delisted firms is Survivorship Bias.",
                },
                {
                  id: "b2",
                  title: "Buying on April 1 using FY25 results published on May 20",
                  tag: "Timestamp Error",
                  detail: "Assumes you knew the March numbers 7 weeks before filing.",
                  answer: "right",
                  explain: "Using data before its public release date is Look-Ahead Bias.",
                },
                {
                  id: "b3",
                  title: "Ignoring delisted 2018 small-caps in a backtest",
                  tag: "Universe Error",
                  detail: "Makes historical returns look artificially high.",
                  answer: "left",
                  explain: "Only counting survivors inflates backtest returns (Survivorship Bias).",
                },
              ],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "Testing a strategy only on companies that still exist in Nifty 500 today (ignoring delisted/failed firms) is called:",
      options: ["Survivorship Bias", "Margin of Safety", "Operating Leverage"],
      a: 0,
      explain: "Survivorship bias overstates historical returns by ignoring companies that went bankrupt or delisted.",
    },
    {
      q: "What does GARP stand for in fundamental stock selection?",
      options: ["Growth at a Reasonable Price", "Gross Asset Return Ratio", "Government Approved Retail Plan"],
      a: 0,
      explain: "GARP balances strong earnings growth and ROCE with reasonable valuation (e.g., PEG < 1.5).",
    },
  ],
};
