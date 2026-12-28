-- StoxNews Database Schema & Migrations (PostgreSQL)
-- Covers all 20 core entities for Indian Stock Market Intelligence & Daily Discovery

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. News Sources
CREATE TABLE IF NOT EXISTS news_sources (
  source_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  source_type TEXT NOT NULL CHECK (source_type IN ('official_exchange', 'regulator', 'government', 'media', 'ir_website')),
  base_url TEXT,
  reliability_score SMALLINT DEFAULT 80 CHECK (reliability_score BETWEEN 0 AND 100),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. News Categories (21 categories)
CREATE TABLE IF NOT EXISTS news_categories (
  category_id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE
);

-- 3. Companies (reuses / maps to NSE & BSE listed universe)
CREATE TABLE IF NOT EXISTS news_companies (
  company_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nse_symbol TEXT NOT NULL UNIQUE,
  bse_code TEXT,
  company_name TEXT NOT NULL,
  sector TEXT NOT NULL,
  market_cap_tier TEXT CHECK (market_cap_tier IN ('Large Cap', 'Mid Cap', 'Small Cap', 'Micro Cap', 'SME')),
  is_fno BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. News Articles
CREATE TABLE IF NOT EXISTS news_articles (
  news_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  external_hash TEXT NOT NULL UNIQUE,
  headline TEXT NOT NULL,
  normalized_headline TEXT NOT NULL,
  source_id UUID REFERENCES news_sources(source_id),
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  is_official_filing BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ NOT NULL,
  collected_at TIMESTAMPTZ DEFAULT NOW(),
  category_id INT REFERENCES news_categories(category_id),
  category_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('pending', 'published', 'rejected', 'scheduled')),
  is_breaking BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  scheduled_for TIMESTAMPTZ,
  view_count INT DEFAULT 0,
  share_count INT DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_news_articles_published ON news_articles (published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_articles_status_cat ON news_articles (status, category_name);

-- 5. Company <-> News Mapping
CREATE TABLE IF NOT EXISTS company_news_mapping (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  news_id UUID NOT NULL REFERENCES news_articles(news_id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES news_companies(company_id) ON DELETE CASCADE,
  nse_symbol TEXT NOT NULL,
  impact_direction TEXT NOT NULL CHECK (impact_direction IN ('Positive', 'Negative', 'Neutral')),
  exposure_type TEXT NOT NULL CHECK (exposure_type IN ('Direct', 'Indirect')),
  impact_reason TEXT NOT NULL,
  UNIQUE (news_id, nse_symbol)
);

-- 6. Sector <-> News Mapping
CREATE TABLE IF NOT EXISTS news_sector_mapping (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  news_id UUID NOT NULL REFERENCES news_articles(news_id) ON DELETE CASCADE,
  sector_name TEXT NOT NULL,
  UNIQUE (news_id, sector_name)
);
CREATE INDEX IF NOT EXISTS idx_news_sector_name ON news_sector_mapping (sector_name);

-- 7. AI Analysis (separate from factual source record)
CREATE TABLE IF NOT EXISTS news_ai_analysis (
  analysis_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  news_id UUID NOT NULL UNIQUE REFERENCES news_articles(news_id) ON DELETE CASCADE,
  ai_summary TEXT NOT NULL,
  sentiment TEXT NOT NULL CHECK (sentiment IN ('Bullish', 'Bearish', 'Neutral', 'Mixed')),
  impact_score SMALLINT NOT NULL CHECK (impact_score BETWEEN 0 AND 100),
  impact_level TEXT NOT NULL CHECK (impact_level IN ('Low', 'Medium', 'High')),
  impact_duration TEXT NOT NULL CHECK (impact_duration IN ('Short-term', 'Long-term', 'Both')),
  direct_or_indirect_impact TEXT NOT NULL CHECK (direct_or_indirect_impact IN ('Direct', 'Indirect', 'Both')),
  impact_explanation TEXT NOT NULL,
  what_happened TEXT NOT NULL,
  why_it_matters TEXT NOT NULL,
  potential_beneficiaries TEXT NOT NULL,
  potential_losers TEXT NOT NULL,
  what_to_monitor TEXT NOT NULL,
  fundamental_analysis JSONB,
  ai_confidence TEXT NOT NULL CHECK (ai_confidence IN ('High', 'Medium', 'Uncertain')),
  verification_status TEXT NOT NULL DEFAULT 'auto_verified' CHECK (verification_status IN ('auto_verified', 'needs_editorial_review', 'editorial_approved')),
  model_used TEXT NOT NULL DEFAULT 'stoxnews-nlp-v1',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Sector Sentiment Daily Snapshots
CREATE TABLE IF NOT EXISTS sector_sentiment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_date DATE NOT NULL,
  sector_name TEXT NOT NULL,
  news_count INT NOT NULL DEFAULT 0,
  positive_count INT NOT NULL DEFAULT 0,
  negative_count INT NOT NULL DEFAULT 0,
  neutral_count INT NOT NULL DEFAULT 0,
  avg_impact_score NUMERIC(5,2) NOT NULL DEFAULT 0,
  overall_sentiment TEXT NOT NULL,
  UNIQUE (snapshot_date, sector_name)
);

-- 9. Daily Market Briefings (8:30 AM, 12:30 PM, 4:00 PM, 6:00 PM IST)
CREATE TABLE IF NOT EXISTS market_briefings (
  briefing_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  briefing_date DATE NOT NULL,
  slot TEXT NOT NULL CHECK (slot IN ('morning', 'midday', 'closing', 'evening_radar')),
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (briefing_date, slot)
);

-- 10. Tomorrow's Market Radar Events
CREATE TABLE IF NOT EXISTS market_events (
  event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company_name TEXT,
  nse_symbol TEXT,
  sector TEXT,
  event_date DATE NOT NULL,
  event_time TEXT NOT NULL DEFAULT 'Time not announced',
  category TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  importance TEXT NOT NULL CHECK (importance IN ('High', 'Medium', 'Low')),
  investor_relevance TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_market_events_date ON market_events (event_date);

-- 11. Today's Market Wrapped
CREATE TABLE IF NOT EXISTS market_wrapped (
  wrapped_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trading_date DATE NOT NULL UNIQUE,
  indices_json JSONB NOT NULL,
  sectors_json JSONB NOT NULL,
  stock_highlights_json JSONB NOT NULL,
  news_highlights_json JSONB NOT NULL,
  sentiment_summary_json JSONB NOT NULL,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12–15. User Personalization Tables
CREATE TABLE IF NOT EXISTS user_news_preferences (
  user_id TEXT PRIMARY KEY,
  market_cap_tiers TEXT[] DEFAULT '{}',
  interests TEXT[] DEFAULT '{}',
  portfolio_symbols TEXT[] DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_saved_news (
  user_id TEXT NOT NULL,
  news_id UUID NOT NULL REFERENCES news_articles(news_id) ON DELETE CASCADE,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, news_id)
);

CREATE TABLE IF NOT EXISTS user_followed_companies (
  user_id TEXT NOT NULL,
  nse_symbol TEXT NOT NULL,
  is_watchlist BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, nse_symbol)
);

CREATE TABLE IF NOT EXISTS user_followed_sectors (
  user_id TEXT NOT NULL,
  sector_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, sector_name)
);

-- 16–18. Market Pulse Polls
CREATE TABLE IF NOT EXISTS market_polls (
  poll_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_date DATE NOT NULL,
  question TEXT NOT NULL,
  poll_type TEXT NOT NULL DEFAULT 'daily_outlook',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS market_poll_options (
  option_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id UUID NOT NULL REFERENCES market_polls(poll_id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  sort_order SMALLINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS market_poll_votes (
  poll_id UUID NOT NULL REFERENCES market_polls(poll_id) ON DELETE CASCADE,
  option_id UUID NOT NULL REFERENCES market_poll_options(option_id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  voted_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (poll_id, user_id)
);

-- 19–20. Analytics & Admin Audit Log
CREATE TABLE IF NOT EXISTS news_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL CHECK (event_type IN ('view', 'share', 'read_complete', 'fundamental_click')),
  news_id UUID REFERENCES news_articles(news_id) ON DELETE SET NULL,
  user_id TEXT,
  occurred_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_news_actions (
  action_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  news_id UUID REFERENCES news_articles(news_id) ON DELETE SET NULL,
  admin_id TEXT NOT NULL,
  action_type TEXT NOT NULL,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
