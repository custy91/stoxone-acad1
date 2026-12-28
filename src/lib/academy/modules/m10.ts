import { ModuleClass } from "../types";

export const MODULE_10: ModuleClass = {
  n: 10,
  level: 3,
  levelLabel: "Advanced",
  title: "Professional Research Workflow",
  short: "Research Workflow",
  blurb: "NSE/BSE filings, Annual Reports, Investor PPTs, Concalls, Credit Ratings, Bulk/Block deals, MCA & SEBI disclosures.",
  topicsCount: 15,
  syllabusTopics: [
    "NSE India company information",
    "BSE corporate announcements",
    "Annual reports & investor PPTs",
    "Quarterly results",
    "Shareholding pattern filings",
    "Bulk and block deals",
    "Insider trading disclosures",
    "Credit rating reports",
    "Concalls & transcripts",
    "Exchange filings & material events",
    "MCA filings",
    "SEBI disclosures & regulations",
    "Order wins & contracts",
    "Tracking corporate actions",
    "Building a research database",
  ],
  practical: "Create a complete primary-source research dossier for one Indian listed company.",
  points: [
    "Primary sources (Annual Report, Investor PPT, Concall Transcript, Exchange Filings) beat social media tips every time.",
    "Credit Rating reports (CRISIL, ICRA, CARE) give an unbiased institutional summary of debt, liquidity, and client concentration.",
    "Track Bulk/Block deals, Insider Trading (PIT) disclosures, and Corporate Actions (splits, bonuses, demergers) on NSE/BSE.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Walk-the-Talk Test", expr: "Guidance Given 4 Quarters Ago vs Actual Results", note: "Tests management credibility" },
    ],
    checklist: [
      "Download latest Annual Report (MD&A, Auditor Report, RPTs, Cash Flow).",
      "Read the last 2–4 Earnings Call Transcripts (focus on analyst Q&A).",
      "Check CRISIL/ICRA credit rating rationale, Bulk/Block deals & BSE Corporate Announcements.",
    ],
  },
  lessons: [
    {
      title: "Annual Reports, Concalls & Credit Rating Reports",
      cards: [
        {
          id: "m10-primary-sources",
          title: "Annual Reports, Concalls & Credit Rating Reports",
          body: [
            "Professional equity researchers don't rely on stock tips or social media — they build a primary-source research dossier for every company. Start with the Annual Report (MD&A, Auditor Report, RPTs, Cash Flow) and Investor Presentations (capacity, product mix, guidance).",
            "Next, read the last 2–4 Quarterly Earnings Call (Concall) Transcripts — especially the analyst Q&A at the end — and download free CRISIL / ICRA / CARE Credit Rating Reports for an unbiased view of debt and liquidity.",
          ],
          deeper: {
            more: [
              "Compare what management promised 4 quarters ago in a concall against what they actually delivered — 'walk-the-talk' builds real trust.",
            ],
          },
          key: "One hour reading a Concall transcript + Credit Rating report beats ten hours on stock forums.",
          reveal: "You mapped the primary-source toolkit used by professional Indian equity researchers.",
          game: {
            type: "pair-match",
            goal: "Match each research question to the exact primary-source document where professionals find it.",
            hints: ["Debt & bank lines = Credit Rating Report; Q&A guidance = Concall; RPTs = Annual Report Notes."],
            params: {
              prompt: "Pair each research question with its primary source:",
              pairs: [
                { id: "q1", left: "FY26 margin & demand guidance", right: "Concall Transcript" },
                { id: "q2", left: "Debt maturity & liquidity rating", right: "CRISIL / ICRA Report" },
                { id: "q3", left: "Related-party loans & RPTs", right: "Annual Report Notes" },
                { id: "q4", left: "Promoter open-market buying", right: "SEBI PIT / SAST Filing" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "NSE/BSE Announcements, Bulk Deals, MCA & SEBI Filings",
      cards: [
        {
          id: "m10-exchange-filings",
          title: "High-Signal Exchange Filings, Bulk Deals & Insider Trades",
          body: [
            "Hundreds of corporate announcements hit NSE India and BSE every day. Most are routine compliance notices (AGM dates, trading window closures). Train yourself to spot high-signal Material Events: large multi-year Order Wins, plant commissioning, SEBI Insider Trading (PIT) open-market buys by promoters, and Bulk/Block deals by marquee funds.",
            "For deeper due diligence on unlisted subsidiaries or director histories, you can also inspect MCA (Ministry of Corporate Affairs) filings.",
          ],
          deeper: {
            more: [
              "Set up free BSE/NSE alerts for the 15–20 companies in your watchlist so you read material announcements the same evening they drop.",
            ],
          },
          key: "Track material filings (orders, capex, insider buys) and ignore routine noise.",
          reveal: "You separated high-signal fundamental filings from routine compliance notices.",
          game: {
            type: "tap-select",
            goal: "Tap the 2 exchange filings that signal genuine fundamental momentum.",
            hints: ["Look for large multi-year order wins and promoter open-market buying."],
            params: {
              prompt: "Select the 2 high-signal BSE/NSE announcements:",
              requiredCount: 2,
              items: [
                {
                  id: "f1",
                  title: "₹1,200 Cr Multi-Year Order Win",
                  metric: "Order Book",
                  tag: "Material Event",
                  detail: "New order equals 65% of last year's total annual revenue.",
                  isTarget: true,
                  reason: "Large order wins relative to revenue give multi-year earnings visibility.",
                },
                {
                  id: "f2",
                  title: "Notice of Annual General Meeting (AGM)",
                  metric: "Routine",
                  tag: "Compliance",
                  detail: "Standard statutory notice sent every year before AGM.",
                  isTarget: false,
                  reason: "Routine compliance filing with no new fundamental catalyst.",
                },
                {
                  id: "f3",
                  title: "Promoter Bought ₹18 Cr from Open Market",
                  metric: "Insider Filing",
                  tag: "SAST / PIT",
                  detail: "Promoter increased stake using personal funds on NSE.",
                  isTarget: true,
                  reason: "Open-market promoter buying signals strong insider conviction.",
                },
                {
                  id: "f4",
                  title: "Trading Window Closure Notice",
                  metric: "Routine",
                  tag: "Compliance",
                  detail: "Standard pre-results blackout notice every quarter.",
                  isTarget: false,
                  reason: "Mandatory quarterly compliance notice, not a business catalyst.",
                },
              ],
            },
          },
        },
        {
          id: "m10-corporate-actions",
          title: "Corporate Actions & Building a Research Database",
          body: [
            "Corporate actions affect share count and structure: Stock Splits (e.g., ₹10 face value split to ₹2) and Bonus Issues (e.g., 1:1 free shares) simply divide the same company into more slices — your total ownership value and Market Cap do not magically double.",
            "By contrast, Demergers (spinning off a fast-growing division into a separate listed stock) and Share Buybacks at low P/E can genuinely unlock shareholder value.",
          ],
          deeper: {
            more: [
              "Store all your notes, PDFs, and financial models in a clean Research Database folder per company (e.g., /Company/AR, /Concalls, /Model) so you can revisit any thesis in 5 minutes.",
            ],
          },
          key: "Splits and bonuses don't create value; earnings growth and value-unlocking demergers do.",
          reveal: "You separated value-neutral splits/bonuses from real fundamental catalysts.",
          game: {
            type: "predict-reveal",
            goal: "Predict the real fundamental impact of a 1:1 Bonus Issue.",
            hints: ["Shares double, so share price halves — total Market Cap stays unchanged."],
            params: {
              scenario: "You own 100 shares of a ₹1,000 stock (total value ₹1,00,000). The company announces a 1:1 Bonus Issue.",
              metrics: [
                { label: "Shares Before", value: "100", tone: "good" },
                { label: "Shares After", value: "200", tone: "good" },
                { label: "Business Profit", value: "Unchanged", tone: "warn" },
              ],
              question: "What happens to the fundamental value of your holding on the ex-bonus date?",
              choices: [
                {
                  id: "b1",
                  label: "Total value stays ~₹1,00,000 (200 shares × ₹500) — only liquidity improves",
                  correct: true,
                  outcome: "Correct! Bonus issues and splits divide the same pizza into more slices without making the pizza bigger.",
                },
                {
                  id: "b2",
                  label: "Your wealth doubles overnight to ₹2,00,000 automatically",
                  correct: false,
                  outcome: "The price adjusts proportionally on the ex-date; business fundamentals don't double.",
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
      q: "Which free public document gives an independent agency's view on a company's debt, liquidity, and customer concentration?",
      options: ["CRISIL / ICRA / CARE Credit Rating Rationale", "Promoter's Social Media", "Intraday Volume Chart"],
      a: 0,
      explain: "Credit rating agencies inspect bank lines, debt schedules, and client concentration in detail.",
    },
    {
      q: "If a company does a 1:5 Stock Split, what happens to its Market Capitalisation?",
      options: ["Increases 5×", "Remains unchanged (shares 5×, price ÷ 5)", "Drops 80%"],
      a: 1,
      explain: "Stock splits only change share count and per-share price proportionally.",
    },
  ],
};
