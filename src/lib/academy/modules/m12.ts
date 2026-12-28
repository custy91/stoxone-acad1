import { ModuleClass } from "../types";

export const MODULE_12: ModuleClass = {
  n: 12,
  level: 4,
  levelLabel: "Expert",
  title: "From Stock Finder to Investor",
  short: "Portfolio & Exit",
  blurb: "Watchlists, ranking frameworks, diversification, position sizing, risk management, quarterly tracking & exit rules.",
  topicsCount: 12,
  syllabusTopics: [
    "Creating a fundamental watchlist",
    "Ranking shortlisted companies",
    "Portfolio diversification",
    "Position sizing",
    "Risk management",
    "Business risk vs market risk",
    "Identifying thesis deterioration",
    "Quarterly result monitoring",
    "Tracking ratio changes",
    "When to hold, review or exit",
    "Portfolio performance measurement",
    "Long-term research system",
  ],
  practical: "Final Project: Research 5 Indian listed companies, rank them using your framework and build an investment report.",
  points: [
    "Rank shortlisted stocks in a structured watchlist across Quality, Growth, Governance, and Valuation.",
    "Cap single-stock (≤25%) and single-sector (≤35%) weights so one surprise cannot wreck your portfolio.",
    "Track quarterly results for Thesis Deterioration (margin collapse, rising debt, broken guidance) rather than daily price noise.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Position Cap Rule", expr: "Max 20–25% per Stock · Max 30–35% per Sector", note: "Prevents concentration blow-ups" },
      { name: "CAGR (Portfolio Return)", expr: "(Ending Value ÷ Beginning Value)^(1/Years) − 1", note: "Measure against Nifty 500 TRI" },
    ],
    checklist: [
      "Write down your 3-bullet 'Buy Thesis' before investing — review it every quarter.",
      "Distinguish temporary Market Risk (index dip) from permanent Business Risk (moat erosion).",
      "Final Project: Rank 5 Indian companies and build a complete investment research report.",
    ],
  },
  lessons: [
    {
      title: "Watchlists, Ranking, Diversification & Position Sizing",
      cards: [
        {
          id: "m12-portfolio-sizing",
          title: "Diversifying & Sizing Your 5-Stock Watchlist",
          body: [
            "Once you have researched 10–15 great Indian companies, organise them into a Ranked Fundamental Watchlist (scored on Quality, Growth, Governance, and Valuation) so you know exactly what to buy when markets dip.",
            "Equally critical is Position Sizing & Diversification: cap any single stock at 20–25% and any single sector at 30–35% of your portfolio so one unexpected regulatory or company shock can never derail your wealth.",
          ],
          deeper: {
            more: [
              "A focused portfolio of 12–18 well-researched businesses across 5–6 uncorrelated sectors gives you meaningful upside without over-diversifying into mediocrity.",
            ],
          },
          key: "Good position sizing lets you sleep through volatility while staying exposed to winners.",
          reveal: "You built a balanced 5-stock portfolio with controlled single-stock and sector exposure.",
          game: {
            type: "portfolio-lab",
            goal: "Allocate 100% of ₹10,00,000 with max 25% per stock and max 35% per sector.",
            hints: ["BEL and HAL are both in Defence — keep their combined weight ≤ 35%."],
            params: {
              capitalInr: 1000000,
              maxSinglePct: 25,
              maxSectorPct: 35,
              goalText: "100% allocated · Max 25% per stock · Max 35% per sector",
              stocks: [
                { symbol: "BEL", name: "Bharat Electronics", sector: "Defence", roce: 34, pe: 42, risk: "Low", startPct: 35 },
                { symbol: "HAL", name: "Hindustan Aeronautics", sector: "Defence", roce: 38, pe: 34, risk: "Low", startPct: 25 },
                { symbol: "KPITTECH", name: "KPIT Technologies", sector: "Auto Tech", roce: 32, pe: 54, risk: "Medium", startPct: 15 },
                { symbol: "DEEPAKNTR", name: "Deepak Nitrite", sector: "Chemicals", roce: 23, pe: 41, risk: "Medium", startPct: 15 },
                { symbol: "CDSL", name: "CDSL", sector: "Capital Markets", roce: 38, pe: 58, risk: "Low", startPct: 10 },
              ],
            },
          },
        },
        {
          id: "m12-business-vs-market-risk",
          title: "Business Risk vs Market Risk",
          body: [
            "Investors confuse two very different risks: Market Risk is broad market volatility (e.g., Nifty 500 drops 10% on global rate fears or election jitters) — it hurts every stock temporarily. Business Risk is company-specific damage (a competitor steals market share, a plant faces a USFDA ban, or debt spirals).",
            "You cannot avoid Market Risk in equities, and you shouldn't panic over it. You control Business Risk through deep fundamental research and sector diversification.",
          ],
          deeper: {
            more: [
              "During a broad market correction, high-quality businesses with zero debt and strong cash flows often fall less and recover first.",
            ],
          },
          key: "You manage Market Risk with time horizon; you manage Business Risk with research and diversification.",
          reveal: "You separated temporary market risk from permanent business risk.",
          game: {
            type: "sort-match",
            goal: "Sort each event into Business Risk vs Market Risk.",
            hints: ["Global macro/Nifty dips affect all stocks (Market Risk); company-specific shocks are Business Risk."],
            params: {
              prompt: "Classify each portfolio risk:",
              buckets: [
                { id: "biz", label: "Business Risk", desc: "Company / sector specific" },
                { id: "mkt", label: "Market Risk", desc: "Broad market volatility" },
              ],
              items: [
                { id: "r1", label: "A rival launches a cheaper substitute stealing 15% market share", bucket: "biz" },
                { id: "r2", label: "Nifty 500 drops 8% on US Fed interest-rate news", bucket: "mkt" },
                { id: "r3", label: "Company's key export plant faces USFDA import alert", bucket: "biz" },
                { id: "r4", label: "Pre-election broad market volatility across all sectors", bucket: "mkt" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Quarterly Monitoring, Thesis Deterioration & Exit Rules",
      cards: [
        {
          id: "m12-thesis-exit",
          title: "Quarterly Tracking: When to Hold, Review or Exit",
          body: [
            "Buying a stock is not 'buy and forget' — it is 'buy and monitor'. Every quarter when results come out, check your 3-bullet Buy Thesis: Are revenues growing? Are OPM and ROCE holding? Is CFO tracking PAT? Has promoter pledging stayed zero?",
            "Hold through normal price volatility if the thesis is intact. Exit decisively when you spot Thesis Deterioration, governance shocks, or when a far superior opportunity offers a wider Margin of Safety.",
          ],
          deeper: {
            more: [
              "Measure your portfolio's long-term CAGR against Nifty 500 TRI once a year — if your active picks consistently lag the index after taxes, refine your selection process.",
            ],
          },
          key: "Sell on broken fundamentals or governance shocks, not on short-term price noise.",
          reveal: "You separated normal market volatility from genuine fundamental thesis deterioration.",
          game: {
            type: "market-sim-chart",
            goal: "Play through 4 quarters of Omega Consumer Ltd and watch how thesis deterioration turns your P&L red.",
            hints: ["Click Play for each quarter to watch OPM compress and P&L swing from green to red."],
            params: {
              symbol: "OMEGA CONSUMER",
              subtitle: "Quarterly Thesis Monitor",
              mainLabel: "Share Price",
              subLabel: "Your Position P&L",
              mainPrefix: "₹",
              subPrefix: "₹",
              subSuffix: "",
              yMin: 280,
              yMax: 600,
              entryPrice: 540,
              leftCardTitle: "Omega Share Price",
              rightCardTitle: "Your P&L (100 shares)",
              beats: [
                {
                  stepLabel: "Q1 FY25",
                  buttonLabel: "Play Q1 (Thesis Intact)",
                  doneText: "Strong Q1! OPM held at 22% and your 100-share position gained +₹4,500.",
                  nextPrompt: "Step 1: Watch Q1 with strong margins and zero debt.",
                  ticks: [
                    [540, 0], [548, 800], [556, 1600], [562, 2200], [570, 3000], [578, 3800], [582, 4200], [585, 4500],
                  ],
                },
                {
                  stepLabel: "Q2 FY25",
                  buttonLabel: "Play Q2 (Rival Enters)",
                  doneText: "New competitor starts price war; OPM dips 22% → 18%, gains erase.",
                  nextPrompt: "Now play Q2 as a new rival undercuts pricing.",
                  ticks: [
                    [580, 4000], [570, 3000], [558, 1800], [545, 500], [532, -800], [520, -2000], [512, -2800], [505, -3500],
                  ],
                },
                {
                  stepLabel: "Q3 FY25",
                  buttonLabel: "Play Q3 (Debt Spikes)",
                  doneText: "OPM falls to 13% and company borrows ₹150 Cr — thesis is breaking!",
                  nextPrompt: "Play Q3 to see what happens when margins compress further.",
                  callout: "Thesis Deterioration: OPM 22% → 13% & Debt Up",
                  ticks: [
                    [498, -4200], [482, -5800], [468, -7200], [455, -8500], [442, -9800], [430, -11000], [420, -12000], [410, -13000],
                  ],
                },
                {
                  stepLabel: "Q4 FY25",
                  buttonLabel: "Play Q4 (CFO Negative)",
                  doneText: "3 straight quarters of falling sales & negative CFO. Exiting early protects capital!",
                  nextPrompt: "Final quarter: watch why holding a broken thesis hurts.",
                  callout: "Exit Signal: Protect remaining capital",
                  ticks: [
                    [402, -13800], [388, -15200], [375, -16500], [362, -17800], [350, -19000], [338, -20200], [328, -21200], [320, -22000],
                  ],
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
      q: "When is the most disciplined fundamental reason to exit a stock?",
      options: [
        "It dropped 5% in one week on broad market news",
        "Quarterly results show structural thesis deterioration (shrinking margins, rising debt, broken guidance)",
        "Your friend bought a different stock",
      ],
      a: 1,
      explain: "Price volatility is normal; exit when the underlying business thesis breaks.",
    },
    {
      q: "Why cap both single-stock weight (≤25%) and single-sector weight (≤35%)?",
      options: [
        "So an unexpected company or sector shock cannot permanently damage your total capital",
        "To maximise brokerage fees",
        "Because NSE blocks >25% allocation",
      ],
      a: 0,
      explain: "Position and sector caps protect your portfolio from unforeseen business or regulatory shocks.",
    },
  ],
};
