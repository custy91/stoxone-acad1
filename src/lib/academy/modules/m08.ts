import { ModuleClass } from "../types";

export const MODULE_8: ModuleClass = {
  n: 8,
  level: 3,
  levelLabel: "Advanced",
  title: "Stock Valuation",
  short: "Valuation",
  blurb: "Intrinsic value, historical/industry P/E, P/B, EV/EBITDA, PEG, DCF, FCF valuation, Margin of Safety, value traps & cyclicals.",
  topicsCount: 16,
  syllabusTopics: [
    "Understanding intrinsic value",
    "Market price vs intrinsic value",
    "Relative valuation",
    "Historical P/E analysis",
    "Industry P/E comparison",
    "Price-to-Book valuation",
    "EV/EBITDA valuation",
    "PEG valuation",
    "Discounted Cash Flow (DCF)",
    "Free Cash Flow valuation",
    "Margin of safety",
    "Understanding value traps",
    "Undervalued growth stocks",
    "Valuing cyclical companies",
    "Valuing banks & NBFCs",
    "Valuing negative-earnings firms",
  ],
  practical: "Calculate the intrinsic value of 3 Indian companies using P/E, EV/EBITDA and DCF methods.",
  points: [
    "Market Price is what you pay; Intrinsic Value is the discounted value of future cash flows.",
    "Always demand a Margin of Safety (20–30%+ discount to conservative intrinsic value).",
    "Never value a cyclical at peak earnings (low P/E at peak = danger); use P/B + ROE for Banks/NBFCs.",
    "Avoid Value Traps: low P/E on a shrinking, low-ROCE business is not a bargain.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Margin of Safety", expr: "(Intrinsic Value − Market Price) ÷ Intrinsic Value × 100", note: "Aim for ≥ 20–30% buffer" },
      { name: "DCF Core Idea", expr: "Present Value of Future Free Cash Flows + Terminal Value", note: "Sensitive to growth & discount rate" },
    ],
    checklist: [
      "Compare current P/E vs the company's 5-year median P/E and Industry P/E.",
      "Use EV/Sales or unit economics only if a high-growth firm currently has negative earnings due to upfront investment.",
    ],
  },
  lessons: [
    {
      title: "Intrinsic Value, DCF & Margin of Safety",
      cards: [
        {
          id: "m8-dcf-mos",
          title: "Intrinsic Value, DCF & Margin of Safety",
          body: [
            "Great companies can still be mediocre investments if you overpay. Market Price is what the market quotes today; Intrinsic Value is what the business is actually worth based on the future Free Cash Flows it will generate, discounted back to today.",
            "Because the future is uncertain, Benjamin Graham taught the concept of Margin of Safety: only buy when Market Price is 20–30%+ below your conservative estimate of Intrinsic Value.",
          ],
          deeper: {
            more: [
              "In DCF (Discounted Cash Flow) models, small changes in Terminal Growth or Discount Rate swing Intrinsic Value wildly — always use conservative assumptions rather than stretching numbers to justify a buy.",
            ],
          },
          key: "If a stock only looks cheap under aggressive 30% growth assumptions, there is no margin of safety.",
          reveal: "You modelled how growth rate and exit P/E shift the 5-year compounding curve and locked in a 25%+ Margin of Safety.",
          game: {
            type: "valuation-lab",
            goal: "Adjust Expected EPS Growth and Exit P/E conservatively to achieve ≥ 25% Margin of Safety over ₹420.",
            hints: ["Watch the green curve rise above the dashed blue CMP line until Margin of Safety ≥ 25%."],
            params: {
              company: "Indus Compounders Ltd",
              currentPrice: 420,
              eps: 18,
              growthStart: 14,
              peExitStart: 22,
              discountRate: 12,
              years: 5,
              targetMosPct: 25,
              goalText: "Find assumptions that give ≥ 25% Margin of Safety over ₹420",
            },
          },
        },
      ],
    },
    {
      title: "Relative Valuation, Value Traps & Special Cases",
      cards: [
        {
          id: "m8-value-traps",
          title: "Historical P/E vs Value Traps",
          body: [
            "Relative valuation compares a stock's current P/E or EV/EBITDA against two benchmarks: (1) its own 5-year / 10-year Historical Median P/E, and (2) its Industry Peer P/E.",
            "However, a low P/E alone is dangerous! A Value Trap is a stock trading at 6×–8× P/E because its core business is dying, margins are shrinking, or debt is piling up.",
          ],
          deeper: {
            more: [
              "True undervalued growth stocks usually look 'cheap' only because of a temporary sector slowdown or short-term capex phase while their ROCE, market share, and balance sheet remain rock-solid.",
            ],
          },
          key: "Cheap for a structural reason is a Value Trap; cheap during a temporary dip is Value.",
          reveal: "You separated the genuine undervalued compounder from the shrinking value trap.",
          game: {
            type: "tap-select",
            goal: "Tap the 1 stock that is genuinely undervalued (NOT a value trap).",
            hints: ["Look for high ROCE, zero debt, and growing market share during a temporary dip."],
            params: {
              prompt: "Which low-P/E stock is a genuine value opportunity rather than a trap?",
              requiredCount: 1,
              items: [
                {
                  id: "trap1",
                  title: "OldPrint Media (P/E 6.5×)",
                  metric: "ROCE 5%",
                  tag: "Sales -8%/yr",
                  detail: "Newspaper circulation declining every year; debt rising to pay dividends.",
                  isTarget: false,
                  reason: "Classic value trap — shrinking core business erodes intrinsic value.",
                },
                {
                  id: "gem1",
                  title: "Precision Bearings India (P/E 16×)",
                  metric: "ROCE 24%",
                  tag: "Zero Debt",
                  detail: "Temporary auto slowdown dipped the stock 30%, while FCF and market share grew.",
                  isTarget: true,
                  reason: "High ROCE, zero debt, and growing market share during a temporary dip.",
                },
              ],
            },
          },
        },
        {
          id: "m8-special-valuations",
          title: "Valuing Cyclicals, Banks/NBFCs & Negative-Earnings Firms",
          body: [
            "Different businesses require different valuation rulers: (1) Cyclicals (Steel, Cement, Sugar) look cheapest (4×–6× P/E) right at the peak of the cycle before earnings crash — value them on EV/EBITDA and mid-cycle earnings.",
            "(2) Banks & NBFCs cannot be valued with EV/EBITDA because deposits and borrowings are their raw material — value them using Price-to-Book (P/B) alongside ROE and NPA quality.",
            "(3) Negative-earnings firms (early-stage tech or heavy-capex ramp-ups) require unit economics, EV/Sales, and path-to-profitability analysis.",
          ],
          deeper: {
            more: [
              "For a high-quality Bank earning 16–18% ROE with <1% Net NPA, 2.5×–3.5× P/B can be fair, whereas a 10% ROE bank with rising NPAs may deserve <1.0× P/B.",
            ],
          },
          key: "Match the valuation tool to the business type: P/B for Banks, EV/EBITDA or mid-cycle P/E for Cyclicals.",
          reveal: "You matched each special company type to its correct valuation lens.",
          game: {
            type: "sort-match",
            goal: "Sort each valuation rule to Banks/NBFCs vs Cyclical Commodities.",
            hints: ["Banks use P/B + ROE; Cyclicals use EV/EBITDA and mid-cycle earnings."],
            params: {
              prompt: "Match each valuation approach:",
              buckets: [
                { id: "bank", label: "Banks & NBFCs", desc: "Lending balance sheets" },
                { id: "cyc", label: "Cyclicals (Steel, Cement)", desc: "Commodity & capex cycles" },
              ],
              items: [
                { id: "v1", label: "Value using Price-to-Book (P/B) & ROE", bucket: "bank" },
                { id: "v2", label: "Beware of super-low P/E at peak cycle earnings", bucket: "cyc" },
                { id: "v3", label: "Check GNPA/NNPA & Credit Cost before P/B", bucket: "bank" },
                { id: "v4", label: "Use EV/EBITDA & Replacement Cost across cycles", bucket: "cyc" },
              ],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "How should you primarily value a Bank or NBFC in India?",
      options: ["EV / EBITDA", "Price-to-Book (P/B) alongside ROE and NPA quality", "Inventory Turnover"],
      a: 1,
      explain: "For banks/NBFCs, money is their raw material, so P/B, ROE, and asset quality (GNPA/NNPA) are key.",
    },
    {
      q: "Why is a very low P/E (e.g., 4×) on a Steel or Commodity company often a trap?",
      options: [
        "Peak-cycle earnings temporarily inflate EPS; when prices normalise, EPS drops and P/E jumps",
        "Because steel companies don't pay taxes",
        "Low P/E always guarantees 100% upside",
      ],
      a: 0,
      explain: "Cyclicals look cheapest right at the peak of the commodity cycle.",
    },
  ],
};
