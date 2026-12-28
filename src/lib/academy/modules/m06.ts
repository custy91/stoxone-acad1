import { ModuleClass } from "../types";

export const MODULE_6: ModuleClass = {
  n: 6,
  level: 3,
  levelLabel: "Advanced",
  title: "Management Quality & Corporate Governance",
  short: "Governance",
  blurb: "Promoter holding, pledging, FII/DII & MF trends, insider trades, RPTs, auditor exits, remuneration & capital allocation.",
  topicsCount: 15,
  syllabusTopics: [
    "Promoter shareholding",
    "Promoter holding changes",
    "Promoter pledging",
    "FII & DII shareholding trends",
    "Mutual fund ownership",
    "Insider transactions",
    "Related-party transactions",
    "Auditor qualifications & exits",
    "Corporate governance red flags",
    "Management remuneration",
    "Capital allocation decisions",
    "Dividend & buyback history",
    "Corporate announcements",
    "Annual report analysis",
    "Spotting financial manipulation",
  ],
  practical: "Analyse promoter and management quality using actual NSE/BSE shareholding & annual report disclosures.",
  points: [
    "Watch Promoter Holding changes and Promoter Pledging (>20% pledge creates forced-selling risk).",
    "Track Mutual Fund (DII) and FII trends alongside Insider Transactions (SAST/PIT filings).",
    "Auditor resignations, excessive management remuneration, and Related-Party loans to promoter entities are major red flags.",
    "Great capital allocators reinvest at high ROCE or return surplus cash via dividends and buybacks.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Pledged Stake Risk", expr: "Pledged Shares ÷ Total Promoter Shares × 100", note: "> 15–20% requires caution; > 50% is a red flag" },
      { name: "Pay-to-Profit Ratio", expr: "Promoter Remuneration ÷ Net Profit × 100", note: "Watch if promoters pay themselves >5–8% of PAT while minority gets zero" },
    ],
    checklist: [
      "Check BSE/NSE Shareholding Pattern for Promoter % trend and Pledged %.",
      "Scan Annual Report Related-Party Transactions (RPTs) for loans to promoter entities.",
      "Verify Auditor's Report for 'Emphasis of Matter', qualifications, or sudden exits.",
    ],
  },
  lessons: [
    {
      title: "Promoter Holding, Pledging & Institutional Trends",
      cards: [
        {
          id: "m6-shareholding-signals",
          title: "Promoter Holding, Pledging, FII/DII & Mutual Funds",
          body: [
            "In India, most listed companies are family- or promoter-run. A high, steady Promoter Shareholding (50%+) aligns the founders' wealth with yours. Even better is Insider Buying — when promoters buy shares from the open market with their own cash (reported under SEBI PIT disclosures).",
            "Watch out for Promoter Pledging: when promoters mortgage their shares as collateral for loans. If the stock falls 25%, lenders can forcibly dump those pledged shares on NSE, triggering a cascade crash.",
            "Also track FII and Mutual Fund (DII) ownership over 4–8 quarters to see if institutions are quietly building conviction.",
          ],
          deeper: {
            more: [
              "Always check the quarterly Shareholding Pattern tab on Screener.in or BSE India — a sudden jump in pledged % or steady promoter selling is an immediate yellow/red flag.",
            ],
          },
          key: "Pledging + falling promoter stake is a warning; open-market buying + rising MF stake is a green flag.",
          reveal: "You separated healthy institutional accumulation from dangerous promoter pledging.",
          game: {
            type: "balance-scale",
            goal: "Weigh the shareholding & governance disclosures on the scale to see why Risks outweigh Strengths here.",
            hints: ["Tap the risk factors (High Pledge, Promoter Selling, RPT Loan) to tip the scale toward Risks."],
            params: {
              prompt: "Tap the governance factors to weigh this company's risk-reward:",
              targetSide: "bear",
              factors: [
                {
                  id: "f1",
                  label: "Promoter Pledge 48%",
                  side: "bear",
                  weight: 7,
                  detail: "High forced-selling risk in market dips",
                },
                {
                  id: "f2",
                  label: "Promoter Stake Fell 68% → 44%",
                  side: "bear",
                  weight: 6,
                  detail: "Heavy insider selling over 4 quarters",
                },
                {
                  id: "f3",
                  label: "2% Dividend Yield",
                  side: "bull",
                  weight: 3,
                  detail: "Small cash payout to shareholders",
                },
                {
                  id: "f4",
                  label: "₹180 Cr RPT Loan to Promoter Firm",
                  side: "bear",
                  weight: 8,
                  detail: "Cash siphoned to private promoter entity",
                },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Governance Red Flags & Financial Manipulation",
      cards: [
        {
          id: "m6-red-flags",
          title: "RPTs, Auditor Exits & Excessive Remuneration",
          body: [
            "Great numbers on a P&L mean nothing if management is manipulating the books. Three corporate governance red flags appear before almost every major Indian stock blow-up:",
            "(1) Related-Party Transactions (RPTs) where listed company cash is lent or paid to private firms owned by promoter relatives; (2) Statutory Auditor Resignations mid-year or qualified audit opinions; and (3) Excessive management remuneration (taking 8–15% of net profit as salary while minority shareholders get zero dividends).",
          ],
          deeper: {
            more: [
              "Open the Annual Report PDF and search (Ctrl+F) for 'Related Party', 'Auditor', 'Resignation', and 'Remuneration' — 15 minutes of checking saves years of capital loss.",
            ],
          },
          key: "If you cannot trust the numbers or the promoter, no valuation is cheap enough.",
          reveal: "You caught all 3 governance red flags before they turned into a portfolio blow-up.",
          game: {
            type: "tap-select",
            goal: "Tap the 3 disclosures that are serious Corporate Governance Red Flags.",
            hints: ["Look for auditor exits, promoter pledging spikes, and cash moving to promoter-owned private firms."],
            params: {
              prompt: "Spot the 3 governance red flags from these exchange filings:",
              requiredCount: 3,
              items: [
                {
                  id: "pledge",
                  title: "Promoter Pledge jumped 8% → 54%",
                  metric: "Shareholding",
                  tag: "Filing",
                  detail: "Promoters pledged over half their stake to raise personal loans.",
                  isTarget: true,
                  reason: "High pledging risks forced margin-call selling in a market dip.",
                },
                {
                  id: "auditor",
                  title: "Statutory Auditor Resigned Mid-Year",
                  metric: "Exchange Alert",
                  tag: "Audit",
                  detail: "Auditor cited 'inability to obtain sufficient audit evidence' and quit.",
                  isTarget: true,
                  reason: "Mid-year auditor resignation over missing evidence is a classic manipulation signal.",
                },
                {
                  id: "buyback",
                  title: "Debt-Free Company Announces Buyback",
                  metric: "Capital Allocation",
                  tag: "Action",
                  detail: "Using surplus cash flow to buy back shares at a reasonable P/E.",
                  isTarget: false,
                  reason: "Returning surplus cash via buybacks is shareholder-friendly.",
                },
                {
                  id: "rpt",
                  title: "₹240 Cr Unsecured Loan to Promoter Firm",
                  metric: "Annual Report",
                  tag: "RPT",
                  detail: "Interest-free advance to an unlisted company owned by promoter relatives.",
                  isTarget: true,
                  reason: "Siphoning listed company cash to private promoter entities is a major RPT red flag.",
                },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Capital Allocation, Dividends & Buybacks",
      cards: [
        {
          id: "m6-cap-alloc",
          title: "Capital Allocation: Reinvestment vs Buybacks vs Diworsification",
          body: [
            "Capital allocation is how management uses the profits a business earns. They have four choices: (1) Reinvest in high-ROCE core expansion, (2) Pay down high-cost debt, (3) Return cash via Dividends or Share Buybacks (tax-efficient when stock is cheap), or (4) Acquire other companies.",
            "Many Indian promoters destroy value through 'diworsification' — taking cash from a great 25% ROCE business and dumping it into unrelated, low-return ventures.",
          ],
          deeper: {
            more: [
              "Look at 5-year Dividend Payout % and Buyback history: consistent cash returns prove the reported profits are real cash, not accounting fiction.",
            ],
          },
          key: "Watch what management DOES with surplus cash, not what they promise on TV.",
          reveal: "You identified value-accretive capital allocation over empire-building.",
          game: {
            type: "predict-reveal",
            goal: "Evaluate two capital allocation choices for a cash-rich Indian mid-cap.",
            hints: ["Buying back cheap shares or expanding high-ROCE capacity compounds EPS."],
            params: {
              scenario: "A debt-free specialty chemical firm has ₹400 Cr surplus cash. Its stock trades at 13× P/E with 26% ROCE.",
              metrics: [
                { label: "Core ROCE", value: "26%", tone: "good" },
                { label: "Current P/E", value: "13×", tone: "good" },
                { label: "Surplus Cash", value: "₹400 Cr", tone: "good" },
              ],
              question: "Which capital allocation move creates the most long-term value per share?",
              choices: [
                {
                  id: "buyback",
                  label: "Fund brownfield expansion at 26% ROCE + buy back shares",
                  correct: true,
                  outcome: "Correct! Reinvesting at 26% ROCE and retiring cheap shares boosts EPS.",
                },
                {
                  id: "unrelated",
                  label: "Acquire an unrelated loss-making real estate firm",
                  correct: false,
                  outcome: "Diworsification into unrelated low-ROCE businesses destroys shareholder wealth.",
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
      q: "Which disclosure is the most urgent warning sign to pause and investigate immediately?",
      options: [
        "A debt-free company paying a 2% dividend",
        "Statutory auditor resigning mid-term citing lack of information",
        "DIIs increasing stake by 1.5%",
      ],
      a: 1,
      explain: "Auditors rarely resign mid-term unless there are serious disagreements or unverified books.",
    },
    {
      q: "Why is a promoter pledging >50% of their stake risky for minority shareholders?",
      options: [
        "If the stock falls, lenders may dump pledged shares, triggering a sharp crash",
        "It automatically increases ROE",
        "SEBI bans dividends",
      ],
      a: 0,
      explain: "Margin calls on pledged shares create forced selling pressure during market downturns.",
    },
  ],
};
