import { ModuleClass } from "../types";

export const MODULE_1: ModuleClass = {
  n: 1,
  level: 1,
  levelLabel: "Beginner",
  title: "Understanding the Indian Stock Market",
  short: "Indian Market",
  blurb: "NSE & BSE, shares, IPO/FPO/OFS, market-cap tiers, Nifty 50/500, delivery vs intraday & market participants.",
  topicsCount: 10,
  syllabusTopics: [
    "What is the stock market?",
    "How NSE and BSE work",
    "What is a share & ownership",
    "Primary market vs secondary market",
    "IPO, FPO, OFS & SME IPO",
    "Large, mid, small & micro-cap",
    "Nifty 50, Nifty 500 & Sensex",
    "Delivery investing vs intraday",
    "Promoters, FII, DII & retail",
    "Reading a stock quote & market cap",
  ],
  practical: "Understand and analyse 10 listed Indian companies (market cap, exchange, promoter vs institutional holding).",
  points: [
    "A share is fractional ownership in a real business — NSE and BSE match buyers and sellers electronically in milliseconds.",
    "Primary Market (IPO, FPO, SME IPO) raises fresh capital; Secondary Market (NSE/BSE) is investor-to-investor trading.",
    "Market Cap = Share Price × Total Shares, which determines Large-cap, Mid-cap, Small-cap, and Micro-cap tiers.",
    "Delivery investing builds long-term business ownership, whereas intraday trading squares off before 3:30 PM.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Market Capitalisation", expr: "Share Price × Total Outstanding Shares", note: "True price tag of the whole business" },
      { name: "Free Float Market Cap", expr: "Market Cap × Non-Promoter %", note: "Used to weight Nifty 50 & Sensex" },
    ],
    checklist: [
      "Never judge a stock as 'cheap' or 'expensive' by its rupee share price alone.",
      "Check Promoters + FII + DII + Retail shareholding to see who owns the company.",
      "Check whether an IPO is a Fresh Issue (money for growth) or an OFS (promoters exiting).",
    ],
  },
  lessons: [
    {
      title: "Stock Market, NSE/BSE & Share Ownership",
      cards: [
        {
          id: "m1-share-ownership",
          title: "What is a share & how NSE / BSE work",
          body: [
            "When a private company wants to expand factories, enter new markets, or pay down debt, it can raise money by dividing ownership into equal units called shares and selling them to the public. Owning even 10 shares of TCS, HDFC Bank, or Titan makes you a legal fractional owner entitled to dividends and voting rights.",
            "NSE (National Stock Exchange) and BSE (Bombay Stock Exchange) are electronic marketplaces where millions of buy and sell orders are matched in milliseconds. You never trade directly with the exchange — you place orders through a SEBI-registered broker (like Zerodha, Groww, Angel One), and your shares are safely stored in electronic form at a Depository (CDSL or NSDL).",
            "Beginner trap: Thinking the stock market is a casino where prices move randomly. Over 1–3 weeks prices fluctuate with sentiment, but over 3–10 years a company's share price tracks its earnings and cash flow growth.",
          ],
          key: "Buying a share means owning a slice of a real Indian business, not a lottery ticket.",
          reveal: "You mapped how NSE, BSE, SEBI, and your Demat account work together to transfer real ownership.",
          game: {
            type: "quote-inspector",
            goal: "Inspect the NSE stock quote below and tap the 2 metrics that tell you the company's true size and institutional backing.",
            hints: ["Market Cap shows total company size; Promoter + DII/FII shows who owns it."],
            params: {
              symbol: "TCS",
              company: "Tata Consultancy Services Ltd",
              sector: "IT Services",
              prompt: "Tap the 2 key fundamental quote tiles (ignore daily price noise):",
              requiredCount: 2,
              hotspots: [
                {
                  id: "ltp",
                  label: "Share Price (LTP)",
                  value: "₹3,920",
                  sub: "+0.8% today",
                  isTarget: false,
                  clue: "Share price alone doesn't tell you if the company is large or small without share count.",
                },
                {
                  id: "mcap",
                  label: "Market Cap",
                  value: "₹14,20,000 Cr",
                  sub: "Large-cap (#2)",
                  isTarget: true,
                  clue: "Spot on! Market Cap = Share Price × Total Shares — the true price tag of the business.",
                },
                {
                  id: "vol",
                  label: "Today's Volume",
                  value: "18.4 Lakh",
                  sub: "NSE + BSE",
                  isTarget: false,
                  clue: "Volume shows daily trading liquidity, not business size or ownership.",
                },
                {
                  id: "prom",
                  label: "Promoter + Inst.",
                  value: "71.8% + 23.1%",
                  sub: "Tata Sons + FII/DII",
                  isTarget: true,
                  clue: "Correct! High promoter & institutional ownership shows strong long-term alignment.",
                },
                {
                  id: "hl",
                  label: "Day High / Low",
                  value: "₹3,945 / ₹3,880",
                  sub: "Intraday range",
                  isTarget: false,
                  clue: "Intraday range is short-term price noise, not a fundamental metric.",
                },
                {
                  id: "fv",
                  label: "Face Value",
                  value: "₹1",
                  sub: "Accounting par",
                  isTarget: false,
                  clue: "Face value only matters for calculating stock split ratios and dividend %.",
                },
              ],
            },
          },
          deeper: {
            more: [
              "Settlement in India runs on T+1: if you buy shares on Monday, they arrive in your CDSL/NSDL Demat account on Tuesday.",
            ],
          },
        },
        {
          id: "m1-mcap-illusion",
          title: "Reading a Stock Quote & Market Capitalisation",
          body: [
            "When you open a stock quote on NSE, BSE, or Screener.in, you see Last Traded Price (LTP), 52-Week High/Low, Volume (shares traded today), and Market Capitalisation. Beginners often fall into the 'low share price trap' — assuming a ₹40 stock is cheaper than a ₹4,000 stock.",
            "In reality, share price by itself means nothing because companies have different numbers of shares. What tells you the true size and price tag of the business is Market Capitalisation = Share Price × Total Outstanding Shares.",
            "For example, if Company A has 1,000 Cr shares at ₹50, its Market Cap is ₹50,000 Cr. If Company B has 5 Cr shares at ₹2,000, its Market Cap is only ₹10,000 Cr — Company A is 5× bigger despite a 40× lower share price!",
          ],
          key: "Market Cap — not share price — tells you the actual size of a company.",
          reveal: "You saw how share count flips which business is larger — always check Market Cap first.",
          game: {
            type: "slider-explore",
            goal: "Adjust Share Price and Total Shares to scale from Mid-cap (₹20,000 Cr+) to Large-cap (₹50,000 Cr+).",
            hints: ["Market Cap (Cr) = Share Price (₹) × Total Shares (Cr)."],
            params: {
              sliders: [
                { id: "price", label: "Share Price", min: 50, max: 2000, step: 50, start: 200, format: "inr" },
                { id: "shares", label: "Total Shares (Cr)", min: 5, max: 100, step: 5, start: 25, format: "num" },
              ],
              outputs: [
                { id: "mcap", label: "Market Capitalisation", format: "cr", tone: "brand", compute: (v) => v.price * v.shares },
              ],
              equation: ["Share Price", "×", "Total Shares (Cr)", "=", "Market Cap (Cr)"],
              goals: [
                { id: "mid", text: "Reach **₹20,000 Cr+** (Mid-cap)", outputId: "mcap", op: ">=", target: 20000 },
                { id: "large", text: "Reach **₹50,000 Cr+** (Large-cap)", outputId: "mcap", op: ">=", target: 50000 },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Primary vs Secondary Market & IPO Types",
      cards: [
        {
          id: "m1-primary-secondary",
          title: "Primary vs Secondary Market, IPO, FPO, OFS & SME IPO",
          body: [
            "In the Primary Market, companies create and sell shares directly to investors: an IPO (Initial Public Offering) is when a private firm lists for the first time; an FPO (Follow-on Public Offer) is when an already-listed firm raises fresh equity; and an SME IPO is for smaller companies (post-issue paid-up capital up to ₹25 Cr) listing on NSE Emerge or BSE SME.",
            "Always check the IPO's 'Objects of the Issue' in its DRHP (Draft Red Herring Prospectus): is it a Fresh Issue (cash goes into the company to build plants or cut debt) or an OFS (Offer for Sale, where existing promoters or PE funds cash out and the company receives ₹0)?",
            "Once listed, all daily buying and selling happens in the Secondary Market on NSE and BSE between investors — the company does not receive money when you buy shares on NSE.",
          ],
          deeper: {
            more: [
              "Many hot IPOs are 70–100% OFS. While OFS isn't automatically bad (early VC/PE investors need exits), you must ask why promoters are selling heavily.",
              "SME IPOs have higher lot sizes (often ₹1L+ per lot) and much lower liquidity than mainboard IPOs — never apply blindly for listing gains.",
            ],
            example: {
              steps: [
                "IPO Size: ₹1,000 Cr = ₹300 Cr Fresh Issue + ₹700 Cr OFS",
                "₹300 Cr goes to company balance sheet for expansion",
                "₹700 Cr goes directly to selling shareholders",
              ],
              result: "Always check the Fresh Issue vs OFS split before investing in any IPO.",
            },
          },
          key: "Fresh Issue IPOs fund business growth; OFS proceeds go to selling shareholders.",
          reveal: "You sorted primary capital raises from secondary market trading accurately.",
          game: {
            type: "sort-match",
            goal: "Sort each Indian market event into Primary Market vs Secondary Market.",
            hints: ["IPOs, FPOs, and SME IPOs happen before/outside regular investor-to-investor trading."],
            params: {
              prompt: "Classify each market event:",
              buckets: [
                { id: "primary", label: "Primary Market", desc: "Company / Promoter issuance" },
                { id: "secondary", label: "Secondary Market", desc: "NSE / BSE daily trading" },
              ],
              items: [
                { id: "ipo", label: "Mainboard IPO & SME IPO", bucket: "primary" },
                { id: "del", label: "Buying TCS shares on NSE", bucket: "secondary" },
                { id: "fpo", label: "Follow-on Public Offer (FPO)", bucket: "primary" },
                { id: "intra", label: "Intraday trade on BSE", bucket: "secondary" },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Market-Cap Tiers, Indices & Participants",
      cards: [
        {
          id: "m1-caps-indices",
          title: "Large, Mid, Small, Micro-cap & Nifty 50 / Sensex",
          body: [
            "SEBI groups Indian listed companies by full market cap: Top 100 are Large-caps (typically ₹80,000 Cr+ — high stability, deep liquidity, lower upside), ranks 101–250 are Mid-caps (sweet spot of proven business + multi-year growth), and 251 onwards are Small-caps & Micro-caps (highest multibagger potential, but 40–60% drawdowns in bear markets).",
            "Indices like Nifty 50 (top 50 NSE firms), Sensex (top 30 BSE firms), and Nifty 500 (broad market covering ~90%+ of NSE market cap) track these tiers using Free-Float Market Cap (excluding locked-in promoter shares).",
          ],
          deeper: {
            more: [
              "During bull markets, micro-caps and small-caps surge fastest, tempting beginners to put 100% of their capital there.",
              "When liquidity dries up in a correction, small-caps can hit lower circuits for days. Always balance core Large/Mid-caps with well-researched Small-caps.",
            ],
            example: {
              steps: [
                "Large-cap (Top 100): HDFC Bank, TCS, Reliance — steady compounders",
                "Mid-cap (101–250): KPIT Tech, Deepak Nitrite — scaling leaders",
                "Small-cap (251+): Emerging niche manufacturers — high risk, high reward",
              ],
              result: "Match your market-cap allocation to your risk tolerance and research depth.",
            },
          },
          key: "Smaller market-cap tiers offer higher multibagger potential but demand stricter governance checks.",
          reveal: "You identified how indices and market-cap tiers map the Indian market.",
          game: {
            type: "tap-select",
            goal: "Tap the 2 accurate statements about Indian market-cap tiers & indices.",
            hints: ["SEBI ranks Large-cap = Top 100, Mid-cap = 101–250."],
            params: {
              prompt: "Select the 2 true statements:",
              requiredCount: 2,
              items: [
                {
                  id: "n500",
                  title: "Nifty 500 covers Large, Mid & Small caps",
                  metric: "~90%+ Mcap",
                  tag: "NSE Index",
                  detail: "Represents broad Indian listed equity across major sectors.",
                  isTarget: true,
                  reason: "Correct! Nifty 500 is the standard broad-market benchmark.",
                },
                {
                  id: "small",
                  title: "Top 100 companies by Market Cap are Small-caps",
                  metric: "SEBI Rule",
                  tag: "Myth",
                  detail: "Top 100 are Large-caps; 251 onwards are Small-caps.",
                  isTarget: false,
                  reason: "Top 100 are Large-cap; 101–250 are Mid-cap.",
                },
                {
                  id: "sensex",
                  title: "Sensex tracks 30 blue-chip companies on BSE",
                  metric: "30 Stocks",
                  tag: "BSE Index",
                  detail: "Weighted by free-float market capitalisation.",
                  isTarget: true,
                  reason: "Correct! Sensex is India's oldest benchmark index of 30 leaders.",
                },
                {
                  id: "micro",
                  title: "Micro-caps have the lowest volatility",
                  metric: "Risk",
                  tag: "Myth",
                  detail: "Micro-caps have thin liquidity and can swing 50%+.",
                  isTarget: false,
                  reason: "Micro-caps have the highest volatility and liquidity risk.",
                },
              ],
            },
          },
        },
        {
          id: "m1-delivery-participants",
          title: "Delivery vs Intraday & Promoters, FII, DII, Retail",
          body: [
            "Delivery investing means paying 100% of the trade value so the shares arrive in your Demat account and you can hold them for years as a true business owner. Intraday trading means buying and selling within the same trading session (9:15 AM – 3:30 PM) using broker leverage — this is short-term price speculation, not fundamental investing.",
            "On NSE/BSE, every company's Shareholding Pattern is published quarterly across 4 buckets: Promoters (founders or government), FIIs (Foreign Institutional Investors), DIIs (Domestic Mutual Funds, LIC, NPS), and Public/Retail.",
            "Tracking how Promoter, FII, and DII stakes shift over 4–8 quarters gives you a powerful institutional pulse.",
          ],
          deeper: {
            more: [
              "When retail shareholding spikes sharply while Promoters and DIIs are selling, shares are moving from 'strong hands' to 'weak hands'.",
              "Conversely, when Promoters hold steady at 50%+ and DIIs/Mutual Funds steadily accumulate, institutional conviction is rising.",
            ],
            example: {
              steps: [
                "Promoters: 55% (high skin-in-the-game)",
                "FIIs + DIIs: 28% (institutional research backing)",
                "Retail: 17% (tight floating supply)",
              ],
              result: "A tight, aligned shareholding structure supports long-term compounding.",
            },
          },
          key: "Fundamental investing uses Delivery; watch Promoter + DII + FII trends for conviction.",
          reveal: "You distinguished long-term delivery ownership and institutional participants from short-term trading.",
          game: {
            type: "blitz-tf",
            goal: "Play the quick-fire True/False Blitz on Delivery Investing, Promoters, FIIs & DIIs.",
            hints: ["Delivery = Demat ownership; Intraday = same-day square-off; DIIs = Indian mutual funds & insurers."],
            params: {
              prompt: "Fact or Myth? Tap fast:",
              items: [
                {
                  id: "q1",
                  statement: "Delivery investing puts shares into your CDSL/NSDL Demat account so you can hold for years.",
                  isTrue: true,
                  explain: "True! Delivery is how long-term fundamental investors build real ownership.",
                },
                {
                  id: "q2",
                  statement: "Intraday trades must be held for at least 30 days before selling.",
                  isTrue: false,
                  explain: "False! Intraday positions are squared off before 3:30 PM on the same day.",
                },
                {
                  id: "q3",
                  statement: "DIIs include Indian Mutual Funds, LIC, and domestic pension funds.",
                  isTrue: true,
                  explain: "True! DII stands for Domestic Institutional Investors.",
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
      q: "Company A trades at ₹100 (500 Cr shares). Company B trades at ₹2,000 (10 Cr shares). Which is larger?",
      options: ["Company B (₹2,000 > ₹100)", "Company A (₹50,000 Cr vs ₹20,000 Cr)", "Both are equal"],
      a: 1,
      explain: "Market Cap = Price × Shares. Company A is ₹50,000 Cr while Company B is ₹20,000 Cr.",
    },
    {
      q: "In an Offer for Sale (OFS) during an IPO, who receives the money?",
      options: ["The company for new factories", "The existing selling shareholders/promoters", "SEBI"],
      a: 1,
      explain: "In an OFS, existing shareholders sell their stake; fresh issue proceeds go to the company.",
    },
    {
      q: "According to SEBI classification, Mid-cap companies are ranked:",
      options: ["1 to 100 by market cap", "101 to 250 by market cap", "251 onwards"],
      a: 1,
      explain: "Top 100 = Large-cap, 101–250 = Mid-cap, 251+ = Small-cap.",
    },
  ],
};
