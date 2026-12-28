# StoxNews – AI-Powered Indian Stock Market Intelligence & Daily Discovery Platform

> *"Don't just read the news. Understand its impact on businesses."*

## 1. Architecture Overview

StoxNews is integrated into **StoxOne Academy** as a dedicated module alongside **Courses**, **StoxTalks**, and **StoxDNA (Fundamental Stock Finder)**.

- **Frontend (`src/components/stoxnews/` & `src/lib/stoxnews/`)**:
  - Client-rendered React 19 / Next.js 15 static-export module with responsive desktop 3-column layout (Left Navigation Sidebar, Main Intelligence Feed, Right Market Pulse & Stocks in Focus Sidebar) and mobile bottom navigation.
  - Connects seamlessly to **StoxDNA** (`/api/stoxdna/stock` & `?view=stoxdna&symbol=...`) for the **News vs Fundamentals** integration.
- **Backend (`server/stoxnews-engine.mjs` mounted on `/srv/server.mjs`)**:
  - Zero-dependency Node.js HTTP API & scheduler running on port `3000`.
  - Collects live Indian market news from RSS feeds (Google News India Markets, NSE/BSE corporate updates, RBI/SEBI policy feeds, sector & earnings feeds), deduplicates syndicated stories via normalized Jaccard similarity, classifies across 21 categories & 19 sectors, maps NSE symbols, and runs the **News Impact Score (0–100)** + **5-Question AI Analysis** pipeline.
  - Fetches live Indian index & bellwether quotes (`^NSEI`, `^BSESN`, `^NSEBANK`, `^CNXMID`, `^CNXSC`) from Yahoo Finance for **Today's Market Wrapped** and **Daily Briefings** (`Asia/Kolkata`).
  - Persists curated articles, admin thresholds, polls, votes, and analytics to `/srv/data/stoxnews-db.json` (and includes a full 20-table PostgreSQL migration in `docs/stoxnews-schema.sql`).

## 2. Environment Variables

Set these on the server (never commit secrets to source control):

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | Optional | Enables GPT-4o-mini structured JSON enrichment for news impact & fundamental interpretation. Falls back to deterministic NLP pipeline if unset. |
| `GEMINI_API_KEY` | Optional | Alternative LLM provider for structured news analysis when `OPENAI_API_KEY` is unset. |
| `STOXNEWS_ADMIN_KEY` | Optional | Admin passphrase header (`x-admin-key`) for mutating `/api/stoxnews/admin/*` endpoints. Defaults to open demo-admin mode if unset in local/dev. |
| `STOXNEWS_DATA_DIR` | Optional | Directory for persistent JSON store (defaults to `/srv/data`). |

## 3. API Endpoints

- `GET /api/stoxnews/feed` — Query params: `category`, `sector`, `sentiment`, `impact`, `duration`, `q`, `symbol`, `breaking`, `page`, `limit`, `includePending`
- `POST /api/stoxnews/refresh` — Triggers live RSS collection & AI pipeline run
- `GET /api/stoxnews/sectors` — Returns aggregated sector sentiment, bullish/bearish counts, and average impact score across all 19 sectors
- `GET /api/stoxnews/radar` — Returns next NSE trading session (skipping weekends & NSE holidays) + 7-day upcoming corporate/macro events (`Time not announced` when omitted)
- `GET /api/stoxnews/briefings` — Returns `Asia/Kolkata` scheduled briefings (`morning` 8:30 AM, `midday` 12:30 PM, `closing` 4:00 PM, `evening_radar` 6:00 PM)
- `GET /api/stoxnews/wrapped` — Returns live index performance, sector highlights, top gainers/losers/active stocks, and top 5 news stories
- `GET /api/stoxnews/polls` & `POST /api/stoxnews/polls/vote` — Live community sentiment polling (one vote per `clientId` per poll)
- `GET /api/stoxnews/admin/overview` & `POST /api/stoxnews/admin/action` — News approval/edit/reject/feature, threshold config, briefing/wrapped regeneration, poll creation, analytics

## 4. Deployment

1. Build static frontend: `rm -rf .next out && npm run build`
2. Deploy `out/` to `/srv/site` and `server/stoxnews-engine.mjs` + updated `/srv/server.mjs` to `/srv/` on the Freestyle VM.
3. Restart the `stoxone` Node server process on port `3000`.
