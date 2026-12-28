import { ModuleClass } from "../types";

export const MODULE_3: ModuleClass = {
  n: 3,
  level: 2,
  levelLabel: "Intermediate",
  title: "Reading Financial Statements",
  short: "Financials",
  blurb: "P&L, Balance Sheet, Cash Flow statement, margins, working capital, receivables, inventory, depreciation & contingent liabilities.",
  topicsCount: 16,
  syllabusTopics: [
    "Profit & Loss statement",
    "Balance Sheet",
    "Cash Flow Statement",
    "Revenue growth",
    "Operating profit & EBITDA",
    "Net profit & EPS",
    "Gross profit margin",
    "Operating profit margin",
    "Net profit margin",
    "Assets & liabilities",
    "Working capital",
    "Receivables & payables",
    "Inventory analysis",
    "Depreciation & amortisation",
    "Contingent liabilities",
    "Cash flow vs reported profit",
  ],
  practical: "Read and analyse the last 5 years of financial statements of an NSE-listed company.",
  points: [
    "The 3 statements work together: P&L (profit over a year), Balance Sheet (assets & debt snapshot), Cash Flow (actual cash in/out).",
    "Track Gross Margin, Operating Margin (OPM), and Net Margin (NPM) separately to pinpoint cost pressures.",
    "Working capital (Inventory + Receivables − Payables) reveals whether growth is generating cash or trapping it.",
    "Always verify Cash Flow from Operations (CFO) vs Net Profit (PAT) and check Contingent Liabilities in Notes to Accounts.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Operating Profit Margin (OPM)", expr: "EBITDA ÷ Revenue × 100", note: "Core operational profitability" },
      { name: "Net Profit Margin (NPM)", expr: "PAT ÷ Revenue × 100", note: "Bottom-line margin after interest & tax" },
      { name: "Cash Conversion", expr: "CFO ÷ PAT", note: "Healthy businesses stay ≥ 0.8× over 3–5 years" },
      { name: "Cash Conversion Cycle", expr: "Inventory Days + Receivable Days − Payable Days", note: "Lower is better" },
    ],
    checklist: [
      "Compare 5-year Cumulative CFO vs 5-year Cumulative PAT.",
      "Check if Trade Receivables or Inventory are growing much faster than Revenue.",
      "Scan Notes to Accounts for Contingent Liabilities (disputed tax/legal claims).",
    ],
  },
  lessons: [
    {
      title: "The Three Statements: P&L, Balance Sheet & Cash Flow",
      cards: [
        {
          id: "m3-three-statements",
          title: "How P&L, Balance Sheet & Cash Flow connect",
          body: [
            "Every listed Indian company publishes three core financial statements every year (and condensed P&L every quarter): (1) The Profit & Loss (P&L) Statement is like a video of Revenue, Expenses, and Net Profit (PAT) earned over 12 months. (2) The Balance Sheet is a photograph on March 31 showing everything the company owns (Assets: Cash, Inventory, Plants, CWIP) vs owes (Liabilities: Debt, Payables) and Shareholders' Equity.",
            "(3) The Cash Flow Statement reconciles accounting profit into actual bank cash across three buckets: Cash Flow from Operations (CFO), Cash Flow from Investing (CFI — capex/acquisitions), and Cash Flow from Financing (CFF — debt raised/repaid, dividends).",
          ],
          deeper: {
            more: [
              "Always read all three statements together over a 5–10 year window on Screener.in or the Annual Report — one single year can be distorted by one-off events.",
            ],
          },
          key: "Never read the P&L in isolation — Balance Sheet and Cash Flow expose hidden stress.",
          reveal: "You routed each financial item to the exact statement where analysts inspect it.",
          game: {
            type: "order-sequence",
            goal: "Arrange the P&L Waterfall in the exact top-to-bottom order from Revenue to Net Profit.",
            hints: ["Start with Revenue (Sales), subtract operating costs for EBITDA, then Depreciation/Interest/Tax to reach PAT."],
            params: {
              prompt: "Use the up/down arrows to order the P&L statement from top to bottom:",
              steps: [
                { id: "rev", label: "1. Revenue (Total Sales)", hint: "Top-line money earned from customers" },
                { id: "ebitda", label: "2. Operating Profit (EBITDA)", hint: "Revenue minus raw materials & operating costs" },
                { id: "ebit", label: "3. EBIT (after Depreciation)", hint: "Operating profit minus non-cash depreciation" },
                { id: "pat", label: "4. Net Profit (PAT)", hint: "Bottom-line profit after Interest & Tax" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Margins, Depreciation & Operating Leverage",
      cards: [
        {
          id: "m3-margins-opm",
          title: "Gross Margin, OPM (EBITDA) & Net Profit Margin",
          body: [
            "Profitability isn't one number — analysts check three margin layers: Gross Margin = (Revenue − Material Cost) ÷ Revenue shows raw pricing power; Operating Profit Margin (OPM / EBITDA %) = EBITDA ÷ Revenue shows core business efficiency before interest, depreciation, and taxes.",
            "Net Profit Margin (NPM) = PAT ÷ Revenue shows what's finally left for shareholders, while EPS = PAT ÷ Total Shares tracks per-share earnings.",
            "When fixed costs (salaries, rent) stay steady while revenue grows, OPM expands — creating Operating Leverage where profits grow much faster than sales.",
          ],
          key: "Rising Revenue + Expanding OPM = explosive EBITDA growth.",
          reveal: "You saw how expanding OPM multiplies operating profit.",
          game: {
            type: "slider-explore",
            goal: "Push Operating Profit (EBITDA) above ₹450 Cr by growing Revenue and expanding OPM.",
            hints: ["EBITDA = Revenue × (OPM ÷ 100)."],
            params: {
              sliders: [
                { id: "rev", label: "Revenue (Cr)", min: 500, max: 2000, step: 100, start: 800, format: "cr" },
                { id: "opm", label: "Operating Margin %", min: 10, max: 35, step: 1, start: 15, format: "pct" },
              ],
              outputs: [
                { id: "ebitda", label: "Operating Profit (EBITDA)", format: "cr", tone: "brand", compute: (v) => (v.rev * v.opm) / 100 },
              ],
              equation: ["Revenue", "×", "OPM %", "=", "EBITDA"],
              goals: [
                { id: "g1", text: "Reach **₹300 Cr+** EBITDA", outputId: "ebitda", op: ">=", target: 300 },
                { id: "g2", text: "Reach **₹450 Cr+** EBITDA", outputId: "ebitda", op: ">=", target: 450 },
              ],
            },
          },
          deeper: {
            more: [
              "Depreciation & Amortisation is a non-cash charge on the P&L spreading the cost of machinery/intangibles over their useful life.",
              "Always check if a company suddenly lengthens asset life to artificially lower depreciation and inflate PAT!",
            ],
          },
        },
      ],
    },
    {
      title: "Working Capital, Receivables, Inventory & Contingent Liabilities",
      cards: [
        {
          id: "m3-working-capital",
          title: "Working Capital, Receivables, Payables & Inventory",
          body: [
            "Working Capital = Inventory + Trade Receivables − Trade Payables measures how much cash is tied up in day-to-day operations. If a business sells ₹1,000 Cr on 120-day credit and holds 90 days of inventory, it must borrow money just to keep running.",
            "Track Inventory Days, Receivable Days, and Payable Days over 5 years. Rising Receivable Days often mean customers are delaying payments or the company is stuffing channels to show fake sales growth.",
          ],
          deeper: {
            more: [
              "Negative working capital (like DMart, Trent, or FMCG leaders) means suppliers fund the company's growth — the business collects cash from customers weeks before paying suppliers!",
            ],
          },
          key: "Short Cash Conversion Cycles free up real cash for compounding.",
          reveal: "You tuned working capital days to release trapped cash.",
          game: {
            type: "slider-explore",
            goal: "Bring the Cash Conversion Cycle down to ≤ 30 days.",
            hints: ["Cash Conversion Cycle = Inventory Days + Receivable Days − Payable Days."],
            params: {
              sliders: [
                { id: "inv", label: "Inventory Days", min: 15, max: 120, step: 5, start: 75, format: "num" },
                { id: "rec", label: "Receivable Days", min: 10, max: 120, step: 5, start: 65, format: "num" },
                { id: "pay", label: "Payable Days", min: 15, max: 90, step: 5, start: 30, format: "num" },
              ],
              outputs: [
                { id: "ccc", label: "Cash Conversion Cycle (Days)", format: "num", tone: "brand", compute: (v) => v.inv + v.rec - v.pay },
              ],
              equation: ["Inventory Days", "+", "Receivable Days", "−", "Payable Days"],
              goals: [
                { id: "ccc30", text: "Reduce **Cash Conversion Cycle ≤ 30 days**", outputId: "ccc", op: "<=", target: 30 },
              ],
            },
          },
        },
        {
          id: "m3-cfo-vs-pat",
          title: "Cash Flow vs Reported Profit & Contingent Liabilities",
          body: [
            "Because accounting allows credit sales to be booked as Revenue immediately, a company can report rising Net Profit (PAT) on its P&L while Cash Flow from Operations (CFO) collapses or turns negative!",
            "Over any 3–5 year period, Cumulative CFO should be at least 80–100% of Cumulative PAT. Also inspect Notes to Accounts for Contingent Liabilities — off-balance-sheet tax disputes, bank guarantees, or lawsuits that aren't recorded as debt yet.",
          ],
          deeper: {
            more: [
              "Watch out for 'Other Income' inflating Net Profit — always separate core operating profit from one-time treasury/land-sale gains.",
            ],
          },
          key: "Profit is an accounting opinion; Operating Cash Flow is a fact.",
          reveal: "You caught the PAT vs CFO divergence and ballooning receivables.",
          game: {
            type: "statement-lab",
            goal: "Inspect this 3-year financial summary and diagnose the hidden risk.",
            hints: ["Compare Net Profit (PAT) vs Cash Flow from Operations (CFO) in FY24 and FY25."],
            params: {
              company: "Apex InfraTech Ltd (Case Study)",
              subtitle: "Consolidated Figures in ₹ Crores",
              columns: ["FY23", "FY24", "FY25"],
              rows: [
                { label: "Revenue (Sales)", values: [500, 610, 700] },
                { label: "EBITDA (Operating Profit)", values: [90, 115, 140] },
                { label: "Net Profit (PAT)", values: [52, 68, 84], highlight: true, flag: "good" },
                { label: "Cash Flow from Ops (CFO)", values: [48, 12, -18], highlight: true, flag: "bad" },
                { label: "Trade Receivables", values: [95, 185, 310], flag: "warn" },
              ],
              question: "What is the biggest red flag in these numbers?",
              options: [
                { id: "opt1", label: "EBITDA grew every year", correct: false, feedback: "Paper EBITDA grew, but check whether cash is arriving." },
                { id: "opt2", label: "PAT is rising while CFO turned negative and Receivables tripled", correct: true, feedback: "Spot on! Sales are being booked on credit without collecting cash." },
                { id: "opt3", label: "Revenue crossed ₹700 Cr", correct: false, feedback: "Uncollected receivables make those profits suspect." },
              ],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "If a company reports ₹100 Cr Net Profit for 3 years straight, but cumulative CFO is ₹15 Cr, what should you check first?",
      options: ["Dividend yield", "Trade Receivables & Inventory buildup", "Nifty 50 weightage"],
      a: 1,
      explain: "Cash is likely stuck in uncollected receivables or unsold inventory.",
    },
    {
      q: "Where do you find disputed tax demands or legal guarantees not yet recorded as debt on the Balance Sheet?",
      options: ["Contingent Liabilities in Notes to Accounts", "Share Price chart", "Gross Margin"],
      a: 0,
      explain: "Contingent liabilities disclose potential future obligations in the Annual Report notes.",
    },
  ],
};
