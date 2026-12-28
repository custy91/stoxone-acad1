import { ModuleClass } from "../types";

export const MODULE_9: ModuleClass = {
  n: 9,
  level: 3,
  levelLabel: "Advanced",
  title: "Sectoral Fundamental Analysis",
  short: "Sector Research",
  blurb: "Sector cycles, Banking/NBFCs, IT, Pharma, Hospitals, Auto, Cap Goods, Defence, Power, Infra, Chemicals, Metals, FMCG, Real Estate & Agri.",
  topicsCount: 16,
  syllabusTopics: [
    "Understanding sector cycles",
    "Banking and NBFC analysis",
    "IT and software companies",
    "Pharmaceuticals",
    "Hospitals and healthcare",
    "Automobile and auto ancillaries",
    "Capital goods and engineering",
    "Defence manufacturing",
    "Power and renewable energy",
    "Infrastructure and construction",
    "Chemicals and speciality chemicals",
    "Metals and mining",
    "FMCG and consumer businesses",
    "Real estate",
    "Agriculture and rural consumption",
    "Sector leaders vs challengers",
  ],
  practical: "Prepare one complete sector research report comparing 5 listed Indian companies.",
  points: [
    "Every Indian sector has its own make-or-break KPIs: NIM/GNPA for Banks, ARPOB/Occupancy for Hospitals, Order Book for Defence/Cap Goods, Pre-sales for Real Estate.",
    "Always compare margins and ROCE within the same sector — 16% OPM in Retail is world-class, while 16% in IT is average.",
    "Identify whether a sector is in a cyclical upcycle (Capex, Defence, Power) or steady compounding (FMCG, Healthcare).",
  ],
  cheatSheet: {
    formulas: [
      { name: "Banks / NBFCs", expr: "NIM + CASA % + GNPA / NNPA + Credit Cost", note: "Asset quality matters more than loan growth" },
      { name: "Hospitals", expr: "ARPOB (Avg Revenue Per Occupied Bed) × Occupancy %", note: "Drives hospital profitability" },
      { name: "Defence / Cap Goods", expr: "Order Book ÷ Annual Revenue", note: "2×–4× signals multi-year execution" },
    ],
    checklist: [
      "Identify the 2 sector-specific KPIs before looking at P/E.",
      "Compare 5 sector peers side-by-side on ROCE, OPM, Working Capital Days, and Valuation.",
    ],
  },
  lessons: [
    {
      title: "Sector KPIs: Banking, Pharma, IT & Hospitals",
      cards: [
        {
          id: "m9-bank-pharma",
          title: "Banking/NBFCs vs Pharma & Healthcare KPIs",
          body: [
            "Every Indian sector has its own business physics and 2–3 make-or-break KPIs. For Banks & NBFCs, track Net Interest Margin (NIM), low-cost CASA deposit ratio, and Asset Quality (Gross NPA / Net NPA & Credit Cost).",
            "For Pharmaceuticals & Hospitals, track R&D % of sales, USFDA plant inspection history, Chronic vs Acute therapy mix, and for hospitals specifically: ARPOB (Average Revenue Per Occupied Bed) and Bed Occupancy %.",
            "For IT Services, track Constant-Currency revenue growth, Deal TCV (Total Contract Value), Attrition %, and Utilisation.",
          ],
          deeper: {
            more: [
              "Never compare a bank's P/E or Debt/Equity to a manufacturing company — deposits count as liabilities on a bank's balance sheet!",
            ],
          },
          key: "Sector context turns raw financial numbers into real business insight.",
          reveal: "You matched Banking and Healthcare KPIs accurately.",
          game: {
            type: "pair-match",
            goal: "Tap a Sector on the left, then tap its make-or-break KPI on the right.",
            hints: ["Banks = CASA & GNPA; Hospitals = ARPOB; IT = Deal TCV; Defence = Order Book."],
            params: {
              prompt: "Match all 4 Indian sectors to their signature KPI:",
              pairs: [
                { id: "bank", left: "Banks & NBFCs", right: "NIM, CASA % & Gross NPA" },
                { id: "hosp", left: "Hospitals", right: "ARPOB & Bed Occupancy %" },
                { id: "it", left: "IT Services", right: "Deal TCV & Constant Currency" },
                { id: "def", left: "Defence & Cap Goods", right: "Order Book & Book-to-Bill" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Capex, Defence, Auto, Chemicals, FMCG & Real Estate",
      cards: [
        {
          id: "m9-capex-consumer",
          title: "Order-Book Sectors vs Consumer & Real Estate",
          body: [
            "In Capital Goods, Defence, Power & Infrastructure, revenue visibility comes from Order Book, Order Inflow growth, and Book-to-Bill ratio — but always watch Working Capital days so government receivables don't trap cash.",
            "In Real Estate, accounting P&L revenue lags apartment sales by 2–4 years, so track quarterly Pre-sales and Cash Collections. In Auto, Chemicals, Metals & FMCG, track Volume growth, Capacity Utilisation, and Rural vs Urban demand.",
          ],
          deeper: {
            more: [
              "In Specialty Chemicals & Metals, global raw-material spreads (e.g., China+1 spreads) drive margin cycles — track global peer commentary too.",
            ],
          },
          key: "In Real Estate and Defence, cash collections and order books lead P&L profit by years.",
          reveal: "You matched industrial, real estate, and consumer KPIs to their exact sectors.",
          game: {
            type: "sort-match",
            goal: "Sort these KPIs into Defence/Cap Goods vs Consumer/Real Estate.",
            hints: ["Order Book belongs to Defence/Cap Goods; Pre-sales & Volume growth belong to Real Estate/FMCG."],
            params: {
              prompt: "Route each KPI to the right sector group:",
              buckets: [
                { id: "ind", label: "Defence / Cap Goods / Infra", desc: "Project & order-driven" },
                { id: "cons", label: "FMCG / Auto / Real Estate", desc: "Consumer & pre-sales" },
              ],
              items: [
                { id: "ob", label: "Order Book & Book-to-Bill Ratio", bucket: "ind" },
                { id: "presale", label: "Quarterly Pre-Sales & Cash Collections", bucket: "cons" },
                { id: "epc", label: "Working Capital Days on Govt Contracts", bucket: "ind" },
                { id: "vol", label: "Rural Volume Growth & Dealer Inventory", bucket: "cons" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Sector Cycles & Emerging Challengers",
      cards: [
        {
          id: "m9-leader-challenger",
          title: "Identifying Sector Leaders & Emerging Challengers",
          body: [
            "Within every sector, compare the established Sector Leader against fast-growing Emerging Challengers. Leaders (like TCS or Asian Paints) offer predictability and deep moats.",
            "Emerging Challengers (like KPIT Tech in auto software or Trent in value fashion during its breakout) grow 2–3× faster from a smaller base while capturing market share and maintaining 25%+ ROCE.",
          ],
          deeper: {
            more: [
              "Prepare a 5-company peer table in Excel/Sheets: compare 5Y Sales CAGR, 5Y PAT CAGR, ROCE, OPM, Debt/Equity, CFO/PAT, and P/E side-by-side.",
            ],
          },
          key: "Compare growth rate, ROCE, and market-share direction across top 5 peers.",
          reveal: "You spotted why institutions re-rate high-ROCE challengers gaining market share.",
          game: {
            type: "predict-reveal",
            goal: "Compare an incumbent leader vs a fast-growing challenger in the same Indian sector.",
            hints: ["Look at 3-year sales CAGR + ROCE + market share direction."],
            params: {
              scenario: "Legacy Leader grows sales at 7%/yr with 22% ROCE. Challenger Co grows sales at 32%/yr with 27% ROCE and zero debt, gaining 4% market share.",
              metrics: [
                { label: "Leader Sales CAGR", value: "7%", tone: "warn" },
                { label: "Challenger CAGR", value: "32%", tone: "good" },
                { label: "Challenger ROCE", value: "27%", tone: "good" },
              ],
              question: "Why do institutional funds re-rate Challenger Co?",
              choices: [
                {
                  id: "ch1",
                  label: "It combines market-share gains with high capital efficiency (27% ROCE)",
                  correct: true,
                  outcome: "Correct! Fast growth without sacrificing ROCE or balance-sheet safety drives strong re-rating.",
                },
                {
                  id: "ch2",
                  label: "Because its stock price is lower in rupees",
                  correct: false,
                  outcome: "Rupee share price never matters; market-share gain + high ROCE drives compounding.",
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
      q: "For a Defence or Capital Goods company like BEL or L&T, which metric best signals revenue 2 years ahead?",
      options: ["Dividend Yield", "Order Book & Order Inflow growth", "Goodwill"],
      a: 1,
      explain: "Order book and new order inflows directly translate into future execution revenue.",
    },
    {
      q: "In Indian Real Estate companies, why do analysts track 'Pre-sales' and 'Collections' more closely than P&L Revenue?",
      options: [
        "Accounting revenue is only booked years later on project handover, while pre-sales show real current demand",
        "Real estate companies don't publish P&L statements",
        "Pre-sales measure stock price volatility",
      ],
      a: 0,
      explain: "Under Ind-AS accounting, real estate P&L revenue lags actual apartment sales by 2–4 years.",
    },
  ],
};
