export type StoxNewsSentiment = "Bullish" | "Bearish" | "Neutral" | "Mixed";
export type StoxNewsImpactLevel = "High" | "Medium" | "Low";
export type StoxNewsDuration = "Short-term" | "Long-term" | "Both";

export interface AffectedCompany {
  symbol: string;
  name: string;
  sector: string;
  marketCapTier: "Large Cap" | "Mid Cap" | "Small Cap" | "Micro Cap" | "SME";
  isFno: boolean;
  impactDirection: "Positive" | "Negative" | "Neutral";
  exposureType: "Direct" | "Indirect";
  reason: string;
}

export interface StoxNewsArticle {
  id: string;
  headline: string;
  description?: string;
  source: string;
  sourceUrl: string;
  isOfficialFiling: boolean;
  publishedAt: string;
  collectedAt: string;
  category: string;
  sectors: string[];
  affectedCompanies: AffectedCompany[];
  sentiment: StoxNewsSentiment;
  impactScore: number;
  impactLevel: StoxNewsImpactLevel;
  impactDuration: StoxNewsDuration;
  directOrIndirect: "Direct" | "Indirect" | "Both";
  impactExplanation: string;
  aiSummary: string;
  aiAnalysis: {
    whatHappened: string;
    whyItMatters: string;
    potentialBeneficiaries: string;
    potentialLosers: string;
    whatToMonitor: string;
  };
  aiConfidence: "High" | "Medium" | "Uncertain";
  verificationStatus: "auto_verified" | "needs_editorial_review" | "editorial_approved";
  status: "published" | "pending" | "rejected" | "scheduled";
  isBreaking: boolean;
  isFeatured: boolean;
  views: number;
  shares: number;
}

export interface SectorImpactItem {
  sector: string;
  newsCount: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  avgImpactScore: number;
  overallSentiment: "Bullish" | "Bearish" | "Neutral";
  affectedCompanies: string[];
  latestNews: {
    id: string;
    headline: string;
    publishedAt: string;
    impactScore: number;
  } | null;
}

export interface RadarEventItem {
  id: string;
  title: string;
  companyName: string;
  nseSymbol: string | null;
  sector: string;
  eventDate: string;
  eventTime: string;
  category: string;
  source: string;
  sourceUrl: string;
  importance: StoxNewsImpactLevel;
  investorRelevance: string;
}

export interface MarketIndexQuote {
  symbol: string;
  name: string;
  price: number | null;
  change: number | null;
  changePct: number | null;
  unavailable?: boolean;
}

export interface StockMoverQuote {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  volume: number;
}

export interface MarketBriefing {
  slot: "morning" | "midday" | "closing" | "evening_radar";
  date: string;
  recentTradingSessions?: string[];
  scheduleTime: string;
  title: string;
  generatedAt: string;
  indices: MarketIndexQuote[];
  topGainers: StockMoverQuote[];
  topLosers: StockMoverQuote[];
  stocksInFocus: {
    symbol: string;
    name: string;
    reason: string;
    sentiment: StoxNewsSentiment;
  }[];
  keyDevelopments: {
    id: string;
    headline: string;
    category: string;
    impactScore: number;
    sentiment: StoxNewsSentiment;
    source: string;
  }[];
  activeSectors: {
    sector: string;
    newsCount: number;
    sentiment: string;
  }[];
  nextSessionEventsCount: number;
  risksToWatch: string[];
}

export interface MarketWrappedData {
  tradingDate: string;
  recentTradingSessions?: string[];
  generatedAt: string;
  indices: MarketIndexQuote[];
  bestNewsSector: SectorImpactItem | null;
  worstNewsSector: SectorImpactItem | null;
  topGainers: StockMoverQuote[];
  topLosers: StockMoverQuote[];
  mostActive: StockMoverQuote[];
  topNews: {
    id: string;
    headline: string;
    source: string;
    category: string;
    sentiment: StoxNewsSentiment;
    impactScore: number;
  }[];
  biggestPositive: { id: string; headline: string } | null;
  biggestNegative: { id: string; headline: string } | null;
  sentimentDistribution: {
    bullish: number;
    bearish: number;
    neutral: number;
    total: number;
  };
}

export interface MarketPoll {
  id: string;
  date: string;
  question: string;
  pollType: string;
  isActive: boolean;
  options: { id: string; label: string; votes: number }[];
  voters: Record<string, string>;
}

export interface StoxNewsUserPrefs {
  clientId: string;
  watchlist: string[];
  portfolio: string[];
  favouriteSectors: string[];
  marketCapTiers: ("Large Cap" | "Mid Cap" | "Small Cap" | "Micro Cap" | "SME")[];
  interests: string[];
  savedArticleIds: string[];
  readArticleIds: string[];
  savedEventIds: string[];
  reminderEventIds: string[];
}
