export type StoxDnaCategory =
  | "trending"
  | "most-searched"
  | "top-fundamental"
  | "improving"
  | "newly-added";

export interface StoxDnaYearRow {
  year: string;
  revenueCr: number;
  ebitdaCr: number;
  patCr: number;
  opmPct: number;
  rocePct: number;
  debtToEquity: number;
  cfoCr: number;
}

export interface StoxDnaPeer {
  symbol: string;
  name: string;
  mcapCr: number;
  pe: number;
  rocePct: number;
  opmPct: number;
  debtToEquity: number;
}

export interface StoxDnaNewsItem {
  title: string;
  category: "Quarterly Results" | "NSE/BSE Filing" | "Management Update" | "Sector News";
  source: string;
  date: string;
}

export interface StoxDnaStock {
  symbol: string;
  name: string;
  sector: string;
  board: "NSE Mainboard" | "NSE Emerge (SME)";
  price: number;
  dayChangePct: number;
  mcapCr: number;
  ratingScore: number; // 0-100
  ratingGrade: "A+" | "A" | "B+" | "B" | "C";
  ratingLabel: "Fortress" | "Strong" | "Improving" | "Moderate" | "Watch";
  categories: StoxDnaCategory[];
  sourceAttribution: string;
  businessOverview: string;
  moat: string;
  ratios: {
    pe: number;
    pb: number;
    evEbitda: number;
    peg: number;
    roePct: number;
    rocePct: number;
    roaPct: number;
    debtToEquity: number;
    currentRatio: number;
    interestCoverage: number;
    fcfCr: number;
    dividendYieldPct: number;
  };
  growth: {
    salesCagr3Y: number;
    patCagr3Y: number;
    salesCagr5Y: number;
    patCagr5Y: number;
  };
  shareholding: {
    promoters: number;
    fii: number;
    dii: number;
    public: number;
    pledgedPct: number;
  };
  history: StoxDnaYearRow[];
  peers: StoxDnaPeer[];
  news: StoxDnaNewsItem[];
  aiAnalysis: {
    summary: string;
    pillars: {
      label: string;
      score: number; // out of 10
      note: string;
    }[];
    bullCase: string[];
    bearCase: string[];
    redFlags: string[];
  };
}

export const STOXDNA_STOCKS: StoxDnaStock[] = [
  {
    symbol: "TCS",
    name: "Tata Consultancy Services Ltd",
    sector: "IT Services & Consulting",
    board: "NSE Mainboard",
    price: 4125.4,
    dayChangePct: 1.18,
    mcapCr: 1492000,
    ratingScore: 91,
    ratingGrade: "A+",
    ratingLabel: "Fortress",
    categories: ["most-searched", "top-fundamental"],
    sourceAttribution: "NSE India · BSE Filings · FY26 Annual Report",
    businessOverview:
      "India's largest IT services and digital transformation leader serving BFSI, Retail, Manufacturing, and Telecom clients across North America, Europe, and India.",
    moat: "Deep enterprise switching costs, 600,000+ global talent engine, and multi-decade Tata group client trust.",
    ratios: {
      pe: 29.4,
      pb: 14.8,
      evEbitda: 20.6,
      peg: 2.4,
      roePct: 51.2,
      rocePct: 64.1,
      roaPct: 31.8,
      debtToEquity: 0.08,
      currentRatio: 2.5,
      interestCoverage: 82.0,
      fcfCr: 44800,
      dividendYieldPct: 1.45,
    },
    growth: { salesCagr3Y: 11.4, patCagr3Y: 10.6, salesCagr5Y: 10.8, patCagr5Y: 9.8 },
    shareholding: { promoters: 71.77, fii: 12.68, dii: 11.02, public: 4.53, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 191754, ebitdaCr: 53057, patCr: 38449, opmPct: 27.7, rocePct: 56, debtToEquity: 0.09, cfoCr: 39949 },
      { year: "FY23", revenueCr: 225458, ebitdaCr: 59259, patCr: 42303, opmPct: 26.3, rocePct: 59, debtToEquity: 0.08, cfoCr: 41965 },
      { year: "FY24", revenueCr: 240893, ebitdaCr: 64296, patCr: 46099, opmPct: 26.7, rocePct: 62, debtToEquity: 0.08, cfoCr: 44338 },
      { year: "FY25", revenueCr: 256420, ebitdaCr: 68150, patCr: 49210, opmPct: 26.6, rocePct: 64, debtToEquity: 0.08, cfoCr: 48120 },
      { year: "FY26E", revenueCr: 274800, ebitdaCr: 73100, patCr: 52900, opmPct: 26.6, rocePct: 64, debtToEquity: 0.07, cfoCr: 51400 },
    ],
    peers: [
      { symbol: "INFY", name: "Infosys Ltd", mcapCr: 785000, pe: 27.8, rocePct: 40.2, opmPct: 23.8, debtToEquity: 0.09 },
      { symbol: "HCLTECH", name: "HCL Technologies", mcapCr: 498000, pe: 28.5, rocePct: 31.4, opmPct: 22.1, debtToEquity: 0.08 },
      { symbol: "WIPRO", name: "Wipro Ltd", mcapCr: 310000, pe: 24.2, rocePct: 19.6, opmPct: 19.2, debtToEquity: 0.21 },
    ],
    news: [
      { title: "TCS signs $1.1B multi-year cloud & AI modernisation deal with European bank", category: "NSE/BSE Filing", source: "NSE Corporate Filing", date: "Dec 22, 2026" },
      { title: "Q2 FY27 constant-currency revenue grows 5.2% YoY; attrition steady at 12.1%", category: "Quarterly Results", source: "BSE Results", date: "Oct 14, 2026" },
    ],
    aiAnalysis: {
      summary: "TCS scores 91/100 (Fortress) on capital efficiency and cash generation, though large scale caps near-term revenue CAGR around 8–11%.",
      pillars: [
        { label: "Business Quality", score: 9.5, note: "Global tier-1 IT moat with sticky Fortune 500 relationships." },
        { label: "Financial Strength", score: 9.8, note: "64% ROCE, virtually zero debt, and >95% CFO/PAT conversion." },
        { label: "Growth Prospects", score: 7.2, note: "Steady 8–11% compounding driven by AI/Cloud migration deals." },
        { label: "Management Quality", score: 9.4, note: "Consistent dividend & buyback capital return policy." },
        { label: "Valuation", score: 7.0, note: "29.4× P/E is fair relative to 5Y median of 28×." },
      ],
      bullCase: ["AI-led enterprise modernisation expands deal TCV.", "Industry-best 26%+ operating margins and ₹44,000+ Cr annual FCF."],
      bearCase: ["US/EU discretionary IT budget slowdowns compress near-term growth.", "High base makes 20%+ annual growth unlikely."],
      redFlags: ["No governance or balance-sheet red flags observed."],
    },
  },
  {
    symbol: "BEL",
    name: "Bharat Electronics Ltd",
    sector: "Defence Electronics",
    board: "NSE Mainboard",
    price: 324.8,
    dayChangePct: 2.01,
    mcapCr: 237400,
    ratingScore: 89,
    ratingGrade: "A+",
    ratingLabel: "Fortress",
    categories: ["trending", "most-searched", "top-fundamental"],
    sourceAttribution: "NSE India · Defence Ministry Filings · Annual Report",
    businessOverview:
      "Navratna PSU supplying radars, electronic warfare systems, missile seekers, and tactical communication gear to the Indian Armed Forces.",
    moat: "Strategic defence licensing, 75%+ domestic market share in defence electronics, and ₹74,000+ Cr order backlog.",
    ratios: {
      pe: 42.1,
      pb: 11.4,
      evEbitda: 29.8,
      peg: 1.85,
      roePct: 26.8,
      rocePct: 34.4,
      roaPct: 12.1,
      debtToEquity: 0.0,
      currentRatio: 1.8,
      interestCoverage: 140.0,
      fcfCr: 4120,
      dividendYieldPct: 0.72,
    },
    growth: { salesCagr3Y: 16.5, patCagr3Y: 22.8, salesCagr5Y: 14.2, patCagr5Y: 21.0 },
    shareholding: { promoters: 51.14, fii: 17.42, dii: 21.18, public: 10.26, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 15368, ebitdaCr: 3340, patCr: 2399, opmPct: 21.7, rocePct: 26, debtToEquity: 0.0, cfoCr: 4207 },
      { year: "FY23", revenueCr: 17734, ebitdaCr: 4086, patCr: 2984, opmPct: 23.0, rocePct: 29, debtToEquity: 0.0, cfoCr: 1190 },
      { year: "FY24", revenueCr: 20268, ebitdaCr: 5046, patCr: 3985, opmPct: 24.9, rocePct: 33, debtToEquity: 0.0, cfoCr: 4659 },
      { year: "FY25", revenueCr: 23800, ebitdaCr: 6180, patCr: 4890, opmPct: 26.0, rocePct: 34, debtToEquity: 0.0, cfoCr: 4510 },
      { year: "FY26E", revenueCr: 27900, ebitdaCr: 7420, patCr: 5820, opmPct: 26.6, rocePct: 35, debtToEquity: 0.0, cfoCr: 5100 },
    ],
    peers: [
      { symbol: "HAL", name: "Hindustan Aeronautics", mcapCr: 288500, pe: 34.5, rocePct: 38.2, opmPct: 31.0, debtToEquity: 0.0 },
      { symbol: "MAZDOCK", name: "Mazagon Dock Shipbuilders", mcapCr: 94000, pe: 36.2, rocePct: 39.0, opmPct: 16.5, debtToEquity: 0.0 },
      { symbol: "DATA-PAT", name: "Data Patterns (India)", mcapCr: 14200, pe: 58.0, rocePct: 21.5, opmPct: 41.0, debtToEquity: 0.02 },
    ],
    news: [
      { title: "BEL wins ₹2,450 Cr radar & electronic warfare contract", category: "NSE/BSE Filing", source: "BSE Announcement", date: "Dec 01, 2026" },
      { title: "Defence indigenisation list boosts local electronics sourcing", category: "Sector News", source: "MoD Update", date: "Dec 14, 2026" },
    ],
    aiAnalysis: {
      summary: "BEL combines 34% ROCE, zero debt, and 3.2× order-book visibility, though 42× P/E requires steady execution.",
      pillars: [
        { label: "Business Quality", score: 9.2, note: "Strategic defence electronics moat with multi-year order visibility." },
        { label: "Financial Strength", score: 9.6, note: "Debt-free balance sheet with strong cash reserves." },
        { label: "Growth Prospects", score: 8.6, note: "16–20% revenue/PAT runway backed by ₹74,000+ Cr backlog." },
        { label: "Management Quality", score: 8.4, note: "Consistent execution and margin expansion (21% → 26%)." },
        { label: "Valuation", score: 6.2, note: "42× P/E trades above historical 25× median; priced for growth." },
      ],
      bullCase: ["Indigenous sub-systems lift OPM above 26%.", "Export defence orders add a new high-margin vertical."],
      bearCase: ["Single-client (Ministry of Defence) budget timing can cause quarterly lumpiness.", "Valuation de-rating risk if order inflows slow."],
      redFlags: ["Monitor receivable days on PSU contracts."],
    },
  },
  {
    symbol: "CDSL",
    name: "Central Depository Services (India) Ltd",
    sector: "Capital Markets Infrastructure",
    board: "NSE Mainboard",
    price: 1692.5,
    dayChangePct: 1.47,
    mcapCr: 35370,
    ratingScore: 88,
    ratingGrade: "A+",
    ratingLabel: "Fortress",
    categories: ["trending", "top-fundamental", "improving"],
    sourceAttribution: "NSE India · SEBI Depository Data · FY26 Results",
    businessOverview:
      "India's largest retail-focused securities depository holding 14.2+ crore demat accounts, earning transaction, IPO corporate action, and annual issuer fees.",
    moat: "Regulated duopoly with NSDL, network effects, and high switching costs.",
    ratios: {
      pe: 56.4,
      pb: 21.2,
      evEbitda: 41.0,
      peg: 1.65,
      roePct: 30.8,
      rocePct: 38.4,
      roaPct: 24.5,
      debtToEquity: 0.0,
      currentRatio: 3.4,
      interestCoverage: 210.0,
      fcfCr: 540,
      dividendYieldPct: 0.65,
    },
    growth: { salesCagr3Y: 29.5, patCagr3Y: 31.2, salesCagr5Y: 32.0, patCagr5Y: 34.1 },
    shareholding: { promoters: 15.0, fii: 16.8, dii: 21.4, public: 46.8, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 551, ebitdaCr: 365, patCr: 312, opmPct: 66.2, rocePct: 36, debtToEquity: 0.0, cfoCr: 308 },
      { year: "FY23", revenueCr: 555, ebitdaCr: 322, patCr: 276, opmPct: 58.0, rocePct: 29, debtToEquity: 0.0, cfoCr: 295 },
      { year: "FY24", revenueCr: 812, ebitdaCr: 492, patCr: 420, opmPct: 60.6, rocePct: 35, debtToEquity: 0.0, cfoCr: 440 },
      { year: "FY25", revenueCr: 1095, ebitdaCr: 645, patCr: 548, opmPct: 58.9, rocePct: 38, debtToEquity: 0.0, cfoCr: 535 },
      { year: "FY26E", revenueCr: 1340, ebitdaCr: 790, patCr: 665, opmPct: 59.0, rocePct: 39, debtToEquity: 0.0, cfoCr: 640 },
    ],
    peers: [
      { symbol: "BSE", name: "BSE Ltd", mcapCr: 74200, pe: 58.0, rocePct: 34.0, opmPct: 48.0, debtToEquity: 0.0 },
      { symbol: "MCX", name: "Multi Commodity Exchange", mcapCr: 31800, pe: 52.4, rocePct: 26.5, opmPct: 51.0, debtToEquity: 0.0 },
      { symbol: "KFINTECH", name: "KFin Technologies", mcapCr: 21400, pe: 61.0, rocePct: 28.0, opmPct: 43.0, debtToEquity: 0.02 },
    ],
    news: [
      { title: "Active demat accounts cross 14.2 crore milestone on CDSL", category: "Sector News", source: "CDSL Monthly Stats", date: "Dec 05, 2026" },
      { title: "Annuity issuer & e-voting revenues rise 28% YoY", category: "Quarterly Results", source: "Investor PPT", date: "Dec 02, 2026" },
    ],
    aiAnalysis: {
      summary: "Asset-light duopoly with 58%+ OPM and 38% ROCE, though transaction revenue is cyclical with equity market volumes.",
      pillars: [
        { label: "Business Quality", score: 9.6, note: "Regulated depository duopoly with near-zero incremental cost." },
        { label: "Financial Strength", score: 9.8, note: "Zero debt, high cash reserves, 98% CFO/PAT." },
        { label: "Growth Prospects", score: 8.5, note: "Secular financialisation of Indian household savings." },
        { label: "Management Quality", score: 8.3, note: "Strong regulatory compliance and tech uptime." },
        { label: "Valuation", score: 5.8, note: "56× P/E prices in sustained bull-market volumes." },
      ],
      bullCase: ["Annuity issuer fees provide a growing floor even in quiet markets.", "Strong operating leverage on IPO & e-voting activity."],
      bearCase: ["Bear-market volume drops directly slow transaction-linked revenues."],
      redFlags: ["SEBI fee-structure revisions can impact transaction pricing."],
    },
  },
  {
    symbol: "KPITTECH",
    name: "KPIT Technologies Ltd",
    sector: "Auto ER&D Software",
    board: "NSE Mainboard",
    price: 1442.0,
    dayChangePct: -1.27,
    mcapCr: 39530,
    ratingScore: 84,
    ratingGrade: "A",
    ratingLabel: "Strong",
    categories: ["trending", "improving"],
    sourceAttribution: "NSE India · Q2 Concall · Annual Report",
    businessOverview:
      "Pure-play automotive software engineering partner helping global OEMs build Software-Defined Vehicles (SDVs), autonomous stacks, and EV powertrains.",
    moat: "Deep embedded domain IP and long-term T25 global OEM engagements.",
    ratios: {
      pe: 52.0,
      pb: 15.6,
      evEbitda: 34.2,
      peg: 1.4,
      roePct: 29.4,
      rocePct: 32.8,
      roaPct: 19.2,
      debtToEquity: 0.14,
      currentRatio: 2.1,
      interestCoverage: 28.0,
      fcfCr: 680,
      dividendYieldPct: 0.45,
    },
    growth: { salesCagr3Y: 28.0, patCagr3Y: 36.4, salesCagr5Y: 27.1, patCagr5Y: 38.0 },
    shareholding: { promoters: 39.47, fii: 23.1, dii: 16.4, public: 21.03, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 2432, ebitdaCr: 438, patCr: 276, opmPct: 18.0, rocePct: 23, debtToEquity: 0.18, cfoCr: 390 },
      { year: "FY23", revenueCr: 3365, ebitdaCr: 634, patCr: 386, opmPct: 18.8, rocePct: 26, debtToEquity: 0.16, cfoCr: 470 },
      { year: "FY24", revenueCr: 4871, ebitdaCr: 991, patCr: 598, opmPct: 20.3, rocePct: 31, debtToEquity: 0.14, cfoCr: 740 },
      { year: "FY25", revenueCr: 5840, ebitdaCr: 1225, patCr: 760, opmPct: 21.0, rocePct: 33, debtToEquity: 0.12, cfoCr: 820 },
      { year: "FY26E", revenueCr: 6780, ebitdaCr: 1450, patCr: 910, opmPct: 21.4, rocePct: 34, debtToEquity: 0.1, cfoCr: 940 },
    ],
    peers: [
      { symbol: "TATAELXSI", name: "Tata Elxsi Ltd", mcapCr: 44800, pe: 55.2, rocePct: 34.0, opmPct: 27.5, debtToEquity: 0.08 },
      { symbol: "LTTS", name: "L&T Technology Services", mcapCr: 54100, pe: 41.0, rocePct: 29.5, opmPct: 19.8, debtToEquity: 0.12 },
    ],
    news: [
      { title: "KPIT wins $180M multi-year autonomous middleware engagement in Japan", category: "NSE/BSE Filing", source: "NSE Filing", date: "Dec 08, 2026" },
      { title: "European OEMs pace Q3 SDV rollouts amid EV demand reset", category: "Management Update", source: "Concall Transcript", date: "Dec 10, 2026" },
    ],
    aiAnalysis: {
      summary: "High-ROCE auto-software specialist with strong 5Y execution, experiencing temporary European OEM deal pacing.",
      pillars: [
        { label: "Business Quality", score: 8.8, note: "Focused vertical leadership in Software-Defined Vehicles." },
        { label: "Financial Strength", score: 9.0, note: "33% ROCE, low debt, and healthy cash conversion." },
        { label: "Growth Prospects", score: 8.2, note: "Asian & US OEM wins offset near-term European softness." },
        { label: "Management Quality", score: 8.7, note: "Consistent margin expansion (18% → 21%)." },
        { label: "Valuation", score: 6.4, note: "52× P/E requires 22%+ earnings growth to sustain." },
      ],
      bullCase: ["Middleware & SDV adoption remains a secular multi-year auto trend."],
      bearCase: ["Prolonged European automaker capex freeze could slow FY27 growth."],
      redFlags: ["High client concentration among top 25 global OEMs."],
    },
  },
  {
    symbol: "TRENT",
    name: "Trent Ltd",
    sector: "Apparel & Value Retail",
    board: "NSE Mainboard",
    price: 6785.0,
    dayChangePct: 1.37,
    mcapCr: 241200,
    ratingScore: 85,
    ratingGrade: "A",
    ratingLabel: "Strong",
    categories: ["most-searched", "improving"],
    sourceAttribution: "NSE India · Tata Enterprise Filings · Q2 PPT",
    businessOverview:
      "Tata Group's flagship fashion and lifestyle retailer operating Westside, value-fashion powerhouse Zudio, and Star Bazaar.",
    moat: "100% private-label control, fast-fashion supply chain, and industry-leading store unit economics.",
    ratios: {
      pe: 98.5,
      pb: 42.0,
      evEbitda: 64.0,
      peg: 2.2,
      roePct: 28.4,
      rocePct: 31.2,
      roaPct: 16.5,
      debtToEquity: 0.42,
      currentRatio: 1.7,
      interestCoverage: 14.2,
      fcfCr: 1120,
      dividendYieldPct: 0.08,
    },
    growth: { salesCagr3Y: 44.0, patCagr3Y: 58.0, salesCagr5Y: 36.2, patCagr5Y: 48.0 },
    shareholding: { promoters: 37.01, fii: 26.8, dii: 15.2, public: 20.99, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 4498, ebitdaCr: 573, patCr: 34, opmPct: 12.7, rocePct: 11, debtToEquity: 0.85, cfoCr: 420 },
      { year: "FY23", revenueCr: 8242, ebitdaCr: 1074, patCr: 394, opmPct: 13.0, rocePct: 21, debtToEquity: 0.65, cfoCr: 790 },
      { year: "FY24", revenueCr: 12375, ebitdaCr: 1922, patCr: 1477, opmPct: 15.5, rocePct: 28, debtToEquity: 0.45, cfoCr: 1380 },
      { year: "FY25", revenueCr: 17150, ebitdaCr: 2790, patCr: 1980, opmPct: 16.3, rocePct: 31, debtToEquity: 0.42, cfoCr: 1810 },
      { year: "FY26E", revenueCr: 22400, ebitdaCr: 3720, patCr: 2560, opmPct: 16.6, rocePct: 33, debtToEquity: 0.35, cfoCr: 2350 },
    ],
    peers: [
      { symbol: "DMART", name: "Avenue Supermarts", mcapCr: 262000, pe: 88.0, rocePct: 19.5, opmPct: 8.1, debtToEquity: 0.03 },
      { symbol: "ABFRL", name: "Aditya Birla Fashion", mcapCr: 31200, pe: 0, rocePct: 4.2, opmPct: 11.0, debtToEquity: 1.45 },
    ],
    news: [
      { title: "Trent adds 38 net new Zudio stores in Q3 across Tier-2/3 cities", category: "Management Update", source: "Business Update", date: "Dec 15, 2026" },
    ],
    aiAnalysis: {
      summary: "Best-in-class retail execution and 31% ROCE, though 98× P/E leaves zero room for store-growth disappointment.",
      pillars: [
        { label: "Business Quality", score: 9.1, note: "Private-label fast fashion creates unmatched inventory turns." },
        { label: "Financial Strength", score: 8.4, note: "Self-funded store rollout with falling leverage." },
        { label: "Growth Prospects", score: 9.2, note: "Massive Tier-2/3 Zudio expansion runway." },
        { label: "Management Quality", score: 9.0, note: "Disciplined capital allocation and store closures where needed." },
        { label: "Valuation", score: 4.8, note: "98.5× P/E is very expensive; vulnerable to SSSG slowdowns." },
      ],
      bullCase: ["Zudio format scales past 1,000+ stores with Star Bazaar turning profitable."],
      bearCase: ["Any slowdown in Same-Store Sales Growth (SSSG) could trigger sharp P/E compression."],
      redFlags: ["Valuation risk is high at near-100× earnings."],
    },
  },
  {
    symbol: "SAHASRA",
    name: "Sahasra Electronic Solutions Ltd",
    sector: "EMS & PCB Assembly",
    board: "NSE Emerge (SME)",
    price: 542.0,
    dayChangePct: 3.15,
    mcapCr: 1355,
    ratingScore: 76,
    ratingGrade: "B+",
    ratingLabel: "Improving",
    categories: ["newly-added", "improving", "trending"],
    sourceAttribution: "NSE Emerge SME · DRHP & H1 FY27 Filings",
    businessOverview:
      "NSE Emerge-listed Electronics System Design & Manufacturing (ESDM) firm producing printed circuit board assemblies, LED lighting modules, and IT hardware.",
    moat: "PLI-aligned domestic electronics manufacturing capabilities and export client approvals.",
    ratios: {
      pe: 36.2,
      pb: 7.4,
      evEbitda: 24.5,
      peg: 1.15,
      roePct: 24.1,
      rocePct: 22.8,
      roaPct: 14.2,
      debtToEquity: 0.28,
      currentRatio: 1.9,
      interestCoverage: 8.4,
      fcfCr: 18,
      dividendYieldPct: 0.0,
    },
    growth: { salesCagr3Y: 38.0, patCagr3Y: 46.0, salesCagr5Y: 34.0, patCagr5Y: 41.0 },
    shareholding: { promoters: 69.2, fii: 2.1, dii: 4.5, public: 24.2, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 62, ebitdaCr: 11, patCr: 6, opmPct: 17.7, rocePct: 16, debtToEquity: 0.55, cfoCr: 4 },
      { year: "FY23", revenueCr: 88, ebitdaCr: 18, patCr: 11, opmPct: 20.5, rocePct: 19, debtToEquity: 0.48, cfoCr: 9 },
      { year: "FY24", revenueCr: 124, ebitdaCr: 28, patCr: 19, opmPct: 22.6, rocePct: 22, debtToEquity: 0.35, cfoCr: 15 },
      { year: "FY25", revenueCr: 178, ebitdaCr: 41, patCr: 28, opmPct: 23.0, rocePct: 23, debtToEquity: 0.28, cfoCr: 22 },
      { year: "FY26E", revenueCr: 245, ebitdaCr: 57, patCr: 39, opmPct: 23.3, rocePct: 24, debtToEquity: 0.22, cfoCr: 31 },
    ],
    peers: [
      { symbol: "KAYNES", name: "Kaynes Technology", mcapCr: 36500, pe: 92.0, rocePct: 18.4, opmPct: 14.5, debtToEquity: 0.19 },
      { symbol: "SYRMA", name: "Syrma SGS Technology", mcapCr: 9800, pe: 54.0, rocePct: 13.8, opmPct: 8.2, debtToEquity: 0.24 },
    ],
    news: [
      { title: "Sahasra commissions new automated SMT line in Noida SEZ", category: "NSE/BSE Filing", source: "NSE Emerge", date: "Dec 19, 2026" },
    ],
    aiAnalysis: {
      summary: "Fast-growing NSE Emerge SME EMS play with improving ROCE and low debt, carrying typical SME liquidity risk.",
      pillars: [
        { label: "Business Quality", score: 7.4, note: "Growing ESDM niche with export & domestic OEM clients." },
        { label: "Financial Strength", score: 7.8, note: "Debt/Equity improving from 0.55× → 0.28×." },
        { label: "Growth Prospects", score: 8.6, note: "Strong 35%+ EMS industry tailwind." },
        { label: "Management Quality", score: 7.5, note: "69.2% promoter holding with zero pledge." },
        { label: "Valuation", score: 7.2, note: "36× P/E is cheaper than mainboard EMS peers." },
      ],
      bullCase: ["New SMT capacity scales export orders and keeps OPM above 22%."],
      bearCase: ["SME lot-size liquidity constraints and working-capital swings."],
      redFlags: ["SME board stocks can hit sharp circuit limits on low volume."],
    },
  },
  {
    symbol: "KOTYARK",
    name: "Kotyark Industries Ltd",
    sector: "Biofuels & Green Energy",
    board: "NSE Emerge (SME)",
    price: 784.0,
    dayChangePct: 1.85,
    mcapCr: 805,
    ratingScore: 73,
    ratingGrade: "B+",
    ratingLabel: "Improving",
    categories: ["newly-added", "improving"],
    sourceAttribution: "NSE Emerge SME · H1 FY27 Filings",
    businessOverview:
      "NSE Emerge-listed biodiesel manufacturer supplying blended green fuel to Indian Oil Marketing Companies (OMCs) and industrial fleets.",
    moat: "Established OMC tender track record and multi-state feedstock procurement.",
    ratios: {
      pe: 28.4,
      pb: 5.2,
      evEbitda: 18.9,
      peg: 0.95,
      roePct: 22.5,
      rocePct: 21.0,
      roaPct: 11.8,
      debtToEquity: 0.34,
      currentRatio: 1.6,
      interestCoverage: 6.8,
      fcfCr: 12,
      dividendYieldPct: 0.4,
    },
    growth: { salesCagr3Y: 42.0, patCagr3Y: 48.0, salesCagr5Y: 38.0, patCagr5Y: 44.0 },
    shareholding: { promoters: 66.8, fii: 1.8, dii: 3.2, public: 28.2, pledgedPct: 0 },
    history: [
      { year: "FY22", revenueCr: 98, ebitdaCr: 14, patCr: 8, opmPct: 14.3, rocePct: 17, debtToEquity: 0.62, cfoCr: 6 },
      { year: "FY23", revenueCr: 132, ebitdaCr: 22, patCr: 14, opmPct: 16.7, rocePct: 19, debtToEquity: 0.48, cfoCr: 11 },
      { year: "FY24", revenueCr: 205, ebitdaCr: 34, patCr: 22, opmPct: 16.6, rocePct: 21, debtToEquity: 0.38, cfoCr: 17 },
      { year: "FY25", revenueCr: 274, ebitdaCr: 46, patCr: 29, opmPct: 16.8, rocePct: 21, debtToEquity: 0.34, cfoCr: 23 },
      { year: "FY26E", revenueCr: 340, ebitdaCr: 58, patCr: 37, opmPct: 17.1, rocePct: 22, debtToEquity: 0.28, cfoCr: 29 },
    ],
    peers: [
      { symbol: "PRAJIND", name: "Praj Industries", mcapCr: 13400, pe: 42.0, rocePct: 26.0, opmPct: 11.2, debtToEquity: 0.05 },
    ],
    news: [
      { title: "Kotyark secures ₹195 Cr biodiesel supply allocation from OMCs", category: "NSE/BSE Filing", source: "NSE Emerge", date: "Dec 16, 2026" },
    ],
    aiAnalysis: {
      summary: "High-growth SME biofuel play with PEG < 1.0×, dependent on OMC tender pricing and feedstock costs.",
      pillars: [
        { label: "Business Quality", score: 7.0, note: "Policy-backed biofuel blending mandate." },
        { label: "Financial Strength", score: 7.4, note: "Steadily deleveraging with 21% ROCE." },
        { label: "Growth Prospects", score: 8.2, note: "Government biodiesel blending targets expand addressable market." },
        { label: "Management Quality", score: 7.2, note: "66.8% promoter skin-in-the-game." },
        { label: "Valuation", score: 7.8, note: "28.4× P/E with 30%+ growth keeps PEG below 1.0×." },
      ],
      bullCase: ["Higher OMC blending mandates drive multi-year volume growth."],
      bearCase: ["Feedstock price volatility and tender-margin dependency."],
      redFlags: ["SME liquidity and client concentration in state OMCs."],
    },
  },
];

const RECENT_KEY = "stoxdna-recent-items-v2";

export interface RecentStockEntry {
  symbol: string;
  name: string;
  board: string;
  price: number;
  dayChangePct: number;
  ratingScore: number;
  ratingGrade: string;
}

export function getRecentStockEntries(): RecentStockEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as RecentStockEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveRecentStockEntry(entry: RecentStockEntry) {
  if (typeof window === "undefined") return;
  try {
    const prev = getRecentStockEntries().filter((s) => s.symbol !== entry.symbol);
    const next = [entry, ...prev].slice(0, 6);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}
