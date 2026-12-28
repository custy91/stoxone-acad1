import { ModuleClass } from "../types";

export const MODULE_4: ModuleClass = {
  n: 4,
  level: 2,
  levelLabel: "Intermediate",
  title: "Financial Ratio Analysis",
  short: "Key Ratios",
  blurb: "ROE, ROCE, ROA, Debt/Equity, Current Ratio, Interest Coverage, P/E, P/B, EV/EBITDA, PEG, EPS, Dividend Yield & FCF.",
  topicsCount: 16,
  syllabusTopics: [
    "Return on Equity (ROE)",
    "Return on Capital Employed (ROCE)",
    "Return on Assets (ROA)",
    "Debt-to-Equity ratio",
    "Current ratio",
    "Interest coverage ratio",
    "Price-to-Earnings (P/E)",
    "Price-to-Book (P/B)",
    "EV/EBITDA",
    "PEG ratio",
    "Earnings Per Share (EPS)",
    "Dividend yield",
    "Asset turnover ratio",
    "Cash conversion cycle",
    "Free Cash Flow (FCF)",
    "Comparing ratios across peers",
  ],
  practical: "Compare 5 companies from the same sector and identify the financially strongest business.",
  points: [
    "Return ratios (ROCE, ROE, ROA) measure capital efficiency; ROCE is debt-neutral and harder to fake.",
    "Solvency & liquidity ratios (Debt-to-Equity, Interest Coverage, Current Ratio) tell you if a business can survive a downturn.",
    "Valuation multiples (P/E, P/B, EV/EBITDA, PEG) must always be compared within the same sector and growth rate.",
    "Free Cash Flow (FCF = CFO − Capex) and Asset Turnover show how cleanly assets turn into surplus cash.",
  ],
  cheatSheet: {
    formulas: [
      { name: "ROCE", expr: "EBIT ÷ (Total Equity + Total Debt) × 100", note: "Gold standard for capital efficiency (>20% strong)" },
      { name: "PEG Ratio", expr: "P/E Ratio ÷ EPS Growth Rate (%)", note: "PEG < 1.5 often signals GARP" },
      { name: "EV/EBITDA", expr: "(Market Cap + Debt − Cash) ÷ EBITDA", note: "Better than P/E for debt-heavy firms" },
      { name: "Free Cash Flow (FCF)", expr: "Cash Flow from Operations − Capex", note: "Surplus cash for shareholders" },
    ],
    checklist: [
      "Check Debt-to-Equity (< 0.5) and Interest Coverage (> 4×) alongside ROE.",
      "Compare P/E, P/B, EV/EBITDA, and Dividend Yield only against direct sector peers.",
    ],
  },
  lessons: [
    {
      title: "Profitability & Solvency Ratios (ROE, ROCE, ROA, Debt)",
      cards: [
        {
          id: "m4-roce-vs-debt",
          title: "ROE, ROCE, ROA & Debt-to-Equity",
          body: [
            "Return ratios measure how hard capital works inside a business. ROE = Net Profit ÷ Shareholders' Equity, while ROA = Net Profit ÷ Total Assets. However, ROE has a flaw: a company can borrow heavy debt to shrink its equity base and make ROE look artificially high.",
            "ROCE = EBIT ÷ (Equity + Total Debt) fixes this by including debt in the denominator. Pairing ROCE (>20%) with low Debt-to-Equity (<0.5×) and strong Interest Coverage = EBIT ÷ Interest (>4×) separates true compounders from leveraged traps.",
          ],
          deeper: {
            more: [
              "If ROE is 28% but ROCE is only 11% and Debt/Equity is 2.0×, the company is relying on risky financial leverage rather than business strength.",
            ],
          },
          key: "High ROE with high Debt is fragile; high ROCE with low Debt is true business quality.",
          reveal: "You saw how reducing debt keeps Debt/Equity safe while lifting ROCE above 25%.",
          game: {
            type: "slider-explore",
            goal: "Achieve ROCE ≥ 25% while keeping Debt/Equity ≤ 0.3×.",
            hints: ["ROCE = EBIT ÷ (Equity + Debt) × 100."],
            params: {
              sliders: [
                { id: "ebit", label: "EBIT (Cr)", min: 50, max: 500, step: 25, start: 150, format: "cr" },
                { id: "equity", label: "Equity (Cr)", min: 200, max: 1000, step: 50, start: 500, format: "cr" },
                { id: "debt", label: "Debt (Cr)", min: 0, max: 800, step: 50, start: 400, format: "cr" },
              ],
              outputs: [
                { id: "roce", label: "ROCE", format: "pct1", tone: "brand", compute: (v) => (v.ebit / (v.equity + v.debt)) * 100 },
                { id: "de", label: "Debt / Equity", format: "x", tone: "neutral", compute: (v) => v.debt / v.equity },
              ],
              equation: ["EBIT", "÷", "(Equity + Debt)", "=", "ROCE %"],
              goals: [
                { id: "roce25", text: "Achieve **ROCE ≥ 25%**", outputId: "roce", op: ">=", target: 25 },
                { id: "lowde", text: "Keep **Debt/Equity ≤ 0.3×**", outputId: "de", op: "<=", target: 0.3 },
              ],
            },
          },
        },
        {
          id: "m4-liquidity-efficiency",
          title: "Current Ratio, Asset Turnover & Peer Comparison",
          body: [
            "Liquidity & efficiency ratios protect you from sudden cash crunches: Current Ratio = Current Assets ÷ Current Liabilities (>1.3×) checks whether near-term assets cover bills due within 12 months. Asset Turnover = Revenue ÷ Total Assets measures how much sales each ₹1 of assets generates.",
            "No ratio makes sense in isolation — always compare 5 direct competitors in the exact same industry side-by-side.",
          ],
          deeper: {
            more: [
              "A grocery retailer has high Asset Turnover (4×+) and thin margins (5%), while a software firm has moderate Asset Turnover and 25%+ margins — both can earn 30% ROCE!",
            ],
          },
          key: "Never judge a ratio in a vacuum — compare against 5 direct sector peers.",
          reveal: "You spotted the financially strongest sector peer using combined efficiency and safety ratios.",
          game: {
            type: "tap-select",
            goal: "Tap the 1 financially strongest company among these 3 sector peers.",
            hints: ["Look for highest ROCE + lowest Debt/Equity + healthy Current Ratio."],
            params: {
              prompt: "Which peer has the strongest financial profile?",
              requiredCount: 1,
              items: [
                {
                  id: "p1",
                  title: "Peer A (High Leverage)",
                  metric: "ROE 28% · D/E 2.1×",
                  tag: "ROCE 11%",
                  detail: "Current Ratio 0.85×, Interest Coverage 1.9×.",
                  isTarget: false,
                  reason: "High ROE is driven by dangerous debt; low ROCE and weak interest coverage.",
                },
                {
                  id: "p2",
                  title: "Peer B (Quality Leader)",
                  metric: "ROCE 31% · D/E 0.05×",
                  tag: "Current 2.4×",
                  detail: "Interest Coverage 45×, Asset Turnover 1.8×, positive FCF.",
                  isTarget: true,
                  reason: "Best-in-class capital efficiency, fortress balance sheet, and strong liquidity.",
                },
                {
                  id: "p3",
                  title: "Peer C (Asset Heavy)",
                  metric: "ROCE 9% · D/E 0.6×",
                  tag: "Current 1.1×",
                  detail: "Low asset turnover (0.4×) and negative FCF.",
                  isTarget: false,
                  reason: "Sub-cost-of-capital ROCE destroys economic value.",
                },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Valuation Multiples & Free Cash Flow",
      cards: [
        {
          id: "m4-peg-pe",
          title: "P/E, P/B, EV/EBITDA, PEG & Dividend Yield",
          body: [
            "Valuation ratios tell you what you're paying for a business's earnings and assets: P/E = Share Price ÷ EPS is the most popular; EV/EBITDA = (Market Cap + Debt − Cash) ÷ EBITDA is better when comparing companies with different debt levels; P/B = Price ÷ Book Value per share is essential for Banks & NBFCs.",
            "PEG = P/E ÷ Annual EPS Growth % bridges price and growth — a 35× P/E stock growing at 30% (PEG 1.17) is often cheaper than a 15× P/E stock growing at 4% (PEG 3.75). Dividend Yield = Annual Dividend ÷ Share Price shows cash income.",
          ],
          deeper: {
            more: [
              "Beware of high Dividend Yield (>7%) on shrinking PSUs or cyclicals — sometimes the yield looks high only because the stock price crashed ahead of an earnings cut.",
            ],
          },
          key: "P/E tells you what you pay today; PEG tells you what you pay per unit of growth.",
          reveal: "You balanced P/E and EPS growth to hit the GARP sweet spot (PEG ≤ 1.20×).",
          game: {
            type: "slider-explore",
            goal: "Find a combination of P/E and EPS Growth that yields a PEG ≤ 1.20×.",
            hints: ["PEG = P/E ÷ EPS Growth %."],
            params: {
              sliders: [
                { id: "pe", label: "P/E Ratio", min: 10, max: 70, step: 2, start: 40, format: "x" },
                { id: "growth", label: "EPS Growth %", min: 5, max: 45, step: 1, start: 16, format: "pct" },
              ],
              outputs: [
                { id: "peg", label: "PEG Ratio", format: "x", tone: "brand", compute: (v) => v.pe / v.growth },
              ],
              equation: ["P/E", "÷", "EPS Growth %", "=", "PEG"],
              goals: [
                { id: "garp", text: "Bring **PEG ≤ 1.20×**", outputId: "peg", op: "<=", target: 1.2 },
              ],
            },
          },
        },
        {
          id: "m4-fcf",
          title: "Free Cash Flow (FCF) & Cash Conversion",
          body: [
            "Free Cash Flow (FCF) = Cash Flow from Operations (CFO) − Capital Expenditure (Capex). While P&L profit is an accounting number, FCF is the actual surplus cash left over after maintaining and expanding factories.",
            "Companies that consistently generate positive FCF can pay down debt, fund new growth, pay dividends, and buy back shares without ever diluting shareholders.",
          ],
          deeper: {
            more: [
              "Note: During a major 1–2 year capex expansion, a great growth company may temporarily have negative FCF — check whether that capex is going into high-ROCE capacity!",
            ],
          },
          key: "FCF is the true surplus cash a business generates for its owners.",
          reveal: "You balanced CFO and Capex to generate strong positive Free Cash Flow.",
          game: {
            type: "fill-blank",
            goal: "Tap the word-bank chips to complete the Free Cash Flow & Interest Coverage formulas.",
            hints: ["FCF = CFO − Capex; Interest Coverage = EBIT ÷ Interest Expense."],
            params: {
              prompt: "Tap chips from the bank below to fill the blanks:",
              segments: [
                "Free Cash Flow =",
                { blankId: "b1", answer: "CFO" },
                "−",
                { blankId: "b2", answer: "Capex" },
                ". Meanwhile, Interest Coverage =",
                { blankId: "b3", answer: "EBIT" },
                "÷ Interest Expense.",
              ],
              bank: ["Capex", "EBIT", "CFO", "Revenue", "Goodwill"],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "Stock X has P/E = 36 and EPS growth = 30%. What is its PEG ratio?",
      options: ["0.83", "1.20", "6.00"],
      a: 1,
      explain: "PEG = 36 ÷ 30 = 1.20.",
    },
    {
      q: "Which valuation multiple accounts for a company's Debt and Cash in addition to Market Cap?",
      options: ["P/E Ratio", "EV / EBITDA", "Dividend Yield"],
      a: 1,
      explain: "Enterprise Value (EV) = Market Cap + Total Debt − Cash.",
    },
  ],
};
