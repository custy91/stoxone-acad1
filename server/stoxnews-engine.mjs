// StoxNews AI Intelligence & Market Data Engine (SQLite + Background Collector)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let DatabaseSync = null;
try {
  ({ DatabaseSync } = require("node:sqlite"));
} catch {
  DatabaseSync = null;
}

const DATA_DIR =
  process.env.STOXNEWS_DATA_DIR ||
  (fs.existsSync("/srv/data") ? "/srv/data" : path.resolve("/tmp", "stoxnews-data"));
const DB_FILE = path.join(DATA_DIR, "stoxnews-db.json");
const SQLITE_FILE = path.join(DATA_DIR, "stoxnews.sqlite");
let sqliteConn = null;
let memDbCache = null;
let activeCollectPromise = null;
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

export const NEWS_CATEGORIES = [
  "Breaking News",
  "Corporate Announcements",
  "NSE/BSE Filings",
  "Results & Earnings",
  "Government Policies",
  "RBI & SEBI Updates",
  "Banking & Finance",
  "Defence",
  "Infrastructure",
  "IT & Technology",
  "Manufacturing",
  "Energy & Power",
  "FMCG",
  "Healthcare & Pharma",
  "SME Companies",
  "IPO News",
  "F&O News",
  "Bulk & Block Deals",
  "Promoter Buying & Selling",
  "Mergers & Acquisitions",
  "Global Market Impact",
];

export const SECTORS = [
  "Banking",
  "NBFC",
  "IT",
  "Pharmaceuticals",
  "Healthcare",
  "Defence",
  "Infrastructure",
  "Capital Goods",
  "Automobile",
  "FMCG",
  "Chemicals",
  "Metals",
  "Energy",
  "Power",
  "Realty",
  "Telecom",
  "Textiles",
  "Consumer Durables",
  "Railways",
];

// NSE Holidays (YYYY-MM-DD) for 2026 & 2027
const NSE_HOLIDAYS = new Set([
  "2026-01-26",
  "2026-03-03",
  "2026-03-26",
  "2026-03-31",
  "2026-04-03",
  "2026-04-14",
  "2026-05-01",
  "2026-05-28",
  "2026-06-26",
  "2026-09-14",
  "2026-10-02",
  "2026-10-20",
  "2026-11-10",
  "2026-11-24",
  "2026-12-25",
  "2027-01-26",
  "2027-03-22",
]);

const COMPANY_DICT = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", sector: "Energy", cap: "Large Cap", fno: true, keys: ["reliance", "ril", "jio"] },
  { symbol: "TCS", name: "Tata Consultancy Services Ltd", sector: "IT", cap: "Large Cap", fno: true, keys: ["tcs", "tata consultancy"] },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", sector: "Banking", cap: "Large Cap", fno: true, keys: ["hdfc bank", "hdfcbank"] },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", sector: "Banking", cap: "Large Cap", fno: true, keys: ["icici bank", "icicibank"] },
  { symbol: "SBIN", name: "State Bank of India", sector: "Banking", cap: "Large Cap", fno: true, keys: ["sbi", "state bank of india"] },
  { symbol: "INFY", name: "Infosys Ltd", sector: "IT", cap: "Large Cap", fno: true, keys: ["infosys", "infy"] },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", sector: "Telecom", cap: "Large Cap", fno: true, keys: ["airtel", "bharti airtel"] },
  { symbol: "ITC", name: "ITC Ltd", sector: "FMCG", cap: "Large Cap", fno: true, keys: ["itc"] },
  { symbol: "LT", name: "Larsen & Toubro Ltd", sector: "Infrastructure", cap: "Large Cap", fno: true, keys: ["l&t", "larsen", "toubro"] },
  { symbol: "HAL", name: "Hindustan Aeronautics Ltd", sector: "Defence", cap: "Large Cap", fno: true, keys: ["hal", "hindustan aeronautics", "tejas"] },
  { symbol: "BEL", name: "Bharat Electronics Ltd", sector: "Defence", cap: "Large Cap", fno: true, keys: ["bel", "bharat electronics"] },
  { symbol: "MAZDOCK", name: "Mazagon Dock Shipbuilders Ltd", sector: "Defence", cap: "Mid Cap", fno: true, keys: ["mazagon", "mazdock"] },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical Industries Ltd", sector: "Pharmaceuticals", cap: "Large Cap", fno: true, keys: ["sun pharma", "sunpharma"] },
  { symbol: "DRREDDY", name: "Dr. Reddy's Laboratories Ltd", sector: "Pharmaceuticals", cap: "Large Cap", fno: true, keys: ["dr reddy", "dr. reddy"] },
  { symbol: "CIPLA", name: "Cipla Ltd", sector: "Pharmaceuticals", cap: "Large Cap", fno: true, keys: ["cipla"] },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals Enterprise Ltd", sector: "Healthcare", cap: "Large Cap", fno: true, keys: ["apollo hospital"] },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", sector: "Automobile", cap: "Large Cap", fno: true, keys: ["tata motors", "jlr"] },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd", sector: "Automobile", cap: "Large Cap", fno: true, keys: ["maruti", "suzuki"] },
  { symbol: "M&M", name: "Mahindra & Mahindra Ltd", sector: "Automobile", cap: "Large Cap", fno: true, keys: ["mahindra"] },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd", sector: "NBFC", cap: "Large Cap", fno: true, keys: ["bajaj finance", "bajfinance"] },
  { symbol: "JIOFIN", name: "Jio Financial Services Ltd", sector: "NBFC", cap: "Large Cap", fno: true, keys: ["jio financial", "jiofin"] },
  { symbol: "IRFC", name: "Indian Railway Finance Corp Ltd", sector: "Railways", cap: "Large Cap", fno: true, keys: ["irfc", "railway finance"] },
  { symbol: "RVNL", name: "Rail Vikas Nigam Ltd", sector: "Railways", cap: "Mid Cap", fno: true, keys: ["rvnl", "rail vikas"] },
  { symbol: "IRCTC", name: "Indian Railway Catering & Tourism Corp", sector: "Railways", cap: "Mid Cap", fno: true, keys: ["irctc"] },
  { symbol: "NTPC", name: "NTPC Ltd", sector: "Power", cap: "Large Cap", fno: true, keys: ["ntpc"] },
  { symbol: "TATAPOWER", name: "Tata Power Company Ltd", sector: "Power", cap: "Large Cap", fno: true, keys: ["tata power"] },
  { symbol: "POWERGRID", name: "Power Grid Corporation of India Ltd", sector: "Power", cap: "Large Cap", fno: true, keys: ["power grid", "powergrid"] },
  { symbol: "ADANIPOWER", name: "Adani Power Ltd", sector: "Power", cap: "Large Cap", fno: false, keys: ["adani power"] },
  { symbol: "TATASTEEL", name: "Tata Steel Ltd", sector: "Metals", cap: "Large Cap", fno: true, keys: ["tata steel"] },
  { symbol: "JSWSTEEL", name: "JSW Steel Ltd", sector: "Metals", cap: "Large Cap", fno: true, keys: ["jsw steel"] },
  { symbol: "HINDALCO", name: "Hindalco Industries Ltd", sector: "Metals", cap: "Large Cap", fno: true, keys: ["hindalco"] },
  { symbol: "DLF", name: "DLF Ltd", sector: "Realty", cap: "Large Cap", fno: true, keys: ["dlf"] },
  { symbol: "LODHA", name: "Macrotech Developers Ltd", sector: "Realty", cap: "Large Cap", fno: true, keys: ["lodha", "macrotech"] },
  { symbol: "DIXON", name: "Dixon Technologies (India) Ltd", sector: "Consumer Durables", cap: "Mid Cap", fno: true, keys: ["dixon"] },
  { symbol: "TITAN", name: "Titan Company Ltd", sector: "Consumer Durables", cap: "Large Cap", fno: true, keys: ["titan"] },
  { symbol: "TRENT", name: "Trent Ltd", sector: "Consumer Durables", cap: "Large Cap", fno: true, keys: ["trent", "zudio"] },
  { symbol: "POLYCAB", name: "Polycab India Ltd", sector: "Capital Goods", cap: "Mid Cap", fno: true, keys: ["polycab"] },
  { symbol: "SIEMENS", name: "Siemens Ltd", sector: "Capital Goods", cap: "Large Cap", fno: true, keys: ["siemens"] },
  { symbol: "ABB", name: "ABB India Ltd", sector: "Capital Goods", cap: "Large Cap", fno: true, keys: ["abb india"] },
  { symbol: "PIDILITIND", name: "Pidilite Industries Ltd", sector: "Chemicals", cap: "Large Cap", fno: true, keys: ["pidilite", "fevicol"] },
  { symbol: "SRF", name: "SRF Ltd", sector: "Chemicals", cap: "Mid Cap", fno: true, keys: ["srf"] },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever Ltd", sector: "FMCG", cap: "Large Cap", fno: true, keys: ["hul", "hindustan unilever"] },
  { symbol: "NESTLEIND", name: "Nestle India Ltd", sector: "FMCG", cap: "Large Cap", fno: true, keys: ["nestle"] },
  { symbol: "PERSISTENT", name: "Persistent Systems Ltd", sector: "IT", cap: "Mid Cap", fno: true, keys: ["persistent"] },
  { symbol: "WIPRO", name: "Wipro Ltd", sector: "IT", cap: "Large Cap", fno: true, keys: ["wipro"] },
  { symbol: "HCLTECH", name: "HCL Technologies Ltd", sector: "IT", cap: "Large Cap", fno: true, keys: ["hcl tech", "hcltech"] },
  { symbol: "ONGC", name: "Oil & Natural Gas Corporation Ltd", sector: "Energy", cap: "Large Cap", fno: true, keys: ["ongc"] },
  { symbol: "COALINDIA", name: "Coal India Ltd", sector: "Energy", cap: "Large Cap", fno: true, keys: ["coal india"] },
  { symbol: "CDSL", name: "Central Depository Services (India) Ltd", sector: "NBFC", cap: "Mid Cap", fno: true, keys: ["cdsl"] },
  { symbol: "KPRMILL", name: "K.P.R. Mill Ltd", sector: "Textiles", cap: "Mid Cap", fno: false, keys: ["kpr mill", "textile"] },
  { symbol: "AXISBANK", name: "Axis Bank Ltd", sector: "Banking", cap: "Large Cap", fno: true, keys: ["axis bank"] },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank Ltd", sector: "Banking", cap: "Large Cap", fno: true, keys: ["kotak"] },
];

const SECTOR_KEYWORDS = [
  { sector: "Banking", keys: ["bank", "rbi", "repo rate", "npa", "casa", "credit growth", "hdfc", "icici", "sbi", "axis", "kotak"] },
  { sector: "NBFC", keys: ["nbfc", "bajaj finance", "jio financial", "microfinance", "lending", "cdsl", "broking", "sebi"] },
  { sector: "IT", keys: ["it ", "software", "tcs", "infosys", "wipro", "hcl", "persistent", "ai ", "cloud", "tech", "deal win"] },
  { sector: "Pharmaceuticals", keys: ["pharma", "usfda", "drug", "cipla", "sun pharma", "dr reddy", "anda", "generic"] },
  { sector: "Healthcare", keys: ["hospital", "healthcare", "apollo", "diagnostic", "clinic"] },
  { sector: "Defence", keys: ["defence", "defense", "hal", "bel", "mazagon", "drdo", "missile", "fighter", "radar", "ministry of defence"] },
  { sector: "Infrastructure", keys: ["infra", "highway", "nhai", "l&t", "epc", "port", "airport", "metro", "construction"] },
  { sector: "Capital Goods", keys: ["capital goods", "transformer", "switchgear", "siemens", "abb", "polycab", "cable", "industrial"] },
  { sector: "Automobile", keys: ["auto", "ev ", "car ", "suv", "tata motors", "maruti", "mahindra", "two-wheeler", "sales volume"] },
  { sector: "FMCG", keys: ["fmcg", "consumer", "hul", "itc", "nestle", "rural demand", "britannia"] },
  { sector: "Chemicals", keys: ["chemical", "agrochemical", "pidilite", "srf", "fluorochemical"] },
  { sector: "Metals", keys: ["steel", "aluminium", "copper", "metal", "mining", "tata steel", "jsw", "hindalco"] },
  { sector: "Energy", keys: ["oil", "gas", "ongc", "reliance", "crude", "refinery", "brent", "coal india"] },
  { sector: "Power", keys: ["power", "solar", "renewable", "ntpc", "tata power", "grid", "electricity", "mw ", "gw "] },
  { sector: "Realty", keys: ["real estate", "realty", "dlf", "lodha", "housing", "pre-sales", "property"] },
  { sector: "Telecom", keys: ["telecom", "5g", "airtel", "jio", "arpu", "spectrum", "vodafone"] },
  { sector: "Textiles", keys: ["textile", "apparel", "garment", "cotton", "spinning", "kpr"] },
  { sector: "Consumer Durables", keys: ["dixon", "ems", "appliance", "titan", "trent", "retail", "jewellery", "electronics"] },
  { sector: "Railways", keys: ["railway", "irfc", "rvnl", "irctc", "vande bharat", "locomotive", "wagon"] },
];

const NOISE_REGEX =
  /share price today|stock price live|stock price today|live updates|stocks to buy|stocks to watch|multibagger|penny stock|price target|should you buy|how to buy|check target|today's top picks|sensex today live|nifty today live|annual report - reserve bank|market live blog/i;

function isNoiseHeadline(headline) {
  const h = String(headline || "").trim();
  if (h.length < 24) return true;
  if (NOISE_REGEX.test(h)) return true;
  return false;
}

const RSS_FEEDS = [
  {
    url: "https://www.cnbctv18.com/commonfeeds/v1/cne/rss/market.xml",
    hintCategory: "Corporate Announcements",
    defaultSource: "CNBC TV18",
  },
  {
    url: "https://www.cnbctv18.com/commonfeeds/v1/cne/rss/business.xml",
    hintCategory: "Corporate Announcements",
    defaultSource: "CNBC TV18",
  },
  {
    url: "https://news.google.com/rss/search?q=(quarterly+results+OR+net+profit+OR+revenue+OR+EBITDA+OR+dividend)+India+NSE+when:7d+-%22share+price+today%22+-%22stock+price+live%22&hl=en-IN&gl=IN&ceid=IN:en",
    hintCategory: "Results & Earnings",
  },
  {
    url: "https://news.google.com/rss/search?q=(SEBI+OR+RBI+OR+monetary+policy+OR+circular)+India+markets+when:7d+-%22share+price+today%22+-%22live+updates%22&hl=en-IN&gl=IN&ceid=IN:en",
    hintCategory: "RBI & SEBI Updates",
  },
  {
    url: "https://news.google.com/rss/search?q=(IPO+subscription+OR+DRHP+OR+IPO+listing+OR+SME+IPO)+India+when:7d+-%22share+price+today%22&hl=en-IN&gl=IN&ceid=IN:en",
    hintCategory: "IPO News",
  },
  {
    url: "https://news.google.com/rss/search?q=(Reliance+OR+TCS+OR+HDFC+OR+ICICI+OR+Infosys+OR+HAL+OR+BEL+OR+Tata+Motors+OR+SBI+OR+Bajaj+Finance+OR+Larsen+OR+Maruti+OR+Sun+Pharma+OR+NTPC)+India+stock+when:7d+-%22share+price+today%22+-%22stock+price+live%22&hl=en-IN&gl=IN&ceid=IN:en",
    hintCategory: "Corporate Announcements",
  },
];

function decodeXml(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getIstNow() {
  const now = new Date();
  const istStr = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  return new Date(istStr);
}

export function formatIstDate(d = getIstNow()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function isTradingDay(isoDate) {
  if (!isoDate || NSE_HOLIDAYS.has(isoDate)) return false;
  const d = new Date(`${isoDate}T12:00:00+05:30`);
  const dow = d.getDay();
  return dow !== 0 && dow !== 6;
}

export function getLastTradingSessionDate(fromIst = getIstNow()) {
  const d = new Date(fromIst.getTime());
  for (let i = 0; i < 15; i++) {
    const iso = formatIstDate(d);
    if (isTradingDay(iso)) return iso;
    d.setDate(d.getDate() - 1);
  }
  return formatIstDate(d);
}

export function getRecentTradingSessions(count = 10, fromIst = getIstNow()) {
  const list = [];
  const d = new Date(fromIst.getTime());
  for (let i = 0; i < 35 && list.length < count; i++) {
    const iso = formatIstDate(d);
    if (isTradingDay(iso)) list.push(iso);
    d.setDate(d.getDate() - 1);
  }
  return list;
}

function getArticleIstDate(publishedAt) {
  const dt = new Date(publishedAt);
  if (Number.isNaN(dt.getTime())) return getLastTradingSessionDate();
  const istStr = dt.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  return formatIstDate(new Date(istStr));
}

export function getNextTradingSessionDate(fromIst = getIstNow()) {
  const d = new Date(fromIst.getTime());
  d.setDate(d.getDate() + 1);
  for (let i = 0; i < 15; i++) {
    const dayOfWeek = d.getDay(); // 0=Sun, 6=Sat
    const iso = formatIstDate(d);
    if (dayOfWeek !== 0 && dayOfWeek !== 6 && !NSE_HOLIDAYS.has(iso)) {
      return iso;
    }
    d.setDate(d.getDate() + 1);
  }
  return formatIstDate(d);
}

function normalizeHeadline(h) {
  return String(h || "")
    .toLowerCase()
    .replace(/\s+-\s+[^-]+$/, "") // strip trailing " - Economic Times" etc.
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function jaccardSimilarity(a, b) {
  const sa = new Set(a.split(" ").filter((w) => w.length > 2));
  const sb = new Set(b.split(" ").filter((w) => w.length > 2));
  if (!sa.size || !sb.size) return 0;
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / (sa.size + sb.size - inter);
}

function getDefaultDbState() {
  const todayIst = formatIstDate();
  return {
    config: {
      aiEnabled: true,
      lowImpactMax: 39,
      highImpactMin: 70,
      lastCollectedAt: null,
      pubDateFixedV2: true,
      totalRuns: 0,
      failedRuns: 0,
    },
    articles: [],
    polls: [
      {
        id: `poll-daily-${todayIst}`,
        date: todayIst,
        question: "What is your market outlook for the next trading session?",
        pollType: "daily_outlook",
        isActive: true,
        options: [
          { id: "bullish", label: "Bullish", votes: 42 },
          { id: "bearish", label: "Bearish", votes: 19 },
          { id: "sideways", label: "Sideways", votes: 27 },
        ],
        voters: {},
      },
      {
        id: "poll-sector-focus",
        date: todayIst,
        question: "Which sector has the strongest business outlook this week?",
        pollType: "sector_outlook",
        isActive: true,
        options: [
          { id: "banking", label: "Banking & Finance", votes: 34 },
          { id: "defence", label: "Defence & Railways", votes: 29 },
          { id: "it", label: "IT & Digital", votes: 18 },
          { id: "pharma", label: "Healthcare & Pharma", votes: 15 },
        ],
        voters: {},
      },
    ],
    briefings: {},
    wrapped: {},
    analytics: {
      views: 0,
      shares: 0,
      fundamentalClicks: 0,
      dailyActiveClients: [],
    },
    adminLogs: [],
  };
}

function getSqlite() {
  if (!DatabaseSync) return null;
  if (sqliteConn) return sqliteConn;
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  sqliteConn = new DatabaseSync(SQLITE_FILE);
  sqliteConn.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      external_hash TEXT UNIQUE,
      published_at TEXT NOT NULL,
      payload_json TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_sn_articles_pub ON articles (published_at DESC);
    CREATE TABLE IF NOT EXISTS kv_store (
      k TEXT PRIMARY KEY,
      v TEXT NOT NULL
    );
  `);
  return sqliteConn;
}

function ensureDb() {
  if (memDbCache) return memDbCache;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const sq = getSqlite();
  if (sq) {
    const def = getDefaultDbState();
    const kvRows = sq.prepare("SELECT k, v FROM kv_store").all();
    if (kvRows.length === 0) {
      // Seed SQLite (migrating from JSON if present)
      let seed = def;
      if (fs.existsSync(DB_FILE)) {
        try { seed = { ...def, ...JSON.parse(fs.readFileSync(DB_FILE, "utf-8")) }; } catch {}
      }
      memDbCache = seed;
      saveDb(seed);
      return memDbCache;
    }
    const kv = Object.fromEntries(kvRows.map((r) => [r.k, JSON.parse(r.v)]));
    const artRows = sq.prepare("SELECT payload_json FROM articles ORDER BY published_at DESC LIMIT 250").all();
    memDbCache = {
      config: kv.config || def.config,
      articles: artRows.map((r) => JSON.parse(r.payload_json)),
      polls: kv.polls || def.polls,
      briefings: kv.briefings || {},
      wrapped: kv.wrapped || {},
      analytics: kv.analytics || def.analytics,
      adminLogs: kv.adminLogs || [],
    };
    return memDbCache;
  }

  if (!fs.existsSync(DB_FILE)) {
    const initial = getDefaultDbState();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    memDbCache = initial;
    return memDbCache;
  }
  try {
    memDbCache = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
    return memDbCache;
  } catch {
    return null;
  }
}

function saveDb(db) {
  memDbCache = db;
  const sq = getSqlite();
  if (sq) {
    try {
      sq.exec("BEGIN");
      const upKv = sq.prepare("INSERT OR REPLACE INTO kv_store (k, v) VALUES (?, ?)");
      for (const key of ["config", "polls", "briefings", "wrapped", "analytics", "adminLogs"]) {
        upKv.run(key, JSON.stringify(db[key]));
      }
      sq.exec("DELETE FROM articles");
      const insArt = sq.prepare(
        "INSERT OR REPLACE INTO articles (id, external_hash, published_at, payload_json) VALUES (?, ?, ?, ?)"
      );
      for (const a of (db.articles || []).slice(0, 250)) {
        insArt.run(a.id, a.externalHash || a.id, a.publishedAt, JSON.stringify(a));
      }
      sq.exec("COMMIT");
      return;
    } catch (e) {
      try { sq.exec("ROLLBACK"); } catch {}
      console.error("StoxNews SQLite save error:", e?.message);
    }
  }
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, DB_FILE);
  } catch (e) {
    console.error("StoxNews saveDb error:", e?.message);
  }
}

function classifyNewsItem(headline, sourceName, hintCategory, config) {
  const text = `${headline} ${sourceName}`.toLowerCase();

  // Category
  let category = hintCategory || "Corporate Announcements";
  if (/q[1-4]\b|quarter|profit|revenue|ebitda|earnings|net profit|results/.test(text)) category = "Results & Earnings";
  else if (/\bipo\b|listing|gmp|red herring|drhp/.test(text)) category = "IPO News";
  else if (/rbi|sebi|repo|monetary policy|circular|regulator/.test(text)) category = "RBI & SEBI Updates";
  else if (/bulk deal|block deal/.test(text)) category = "Bulk & Block Deals";
  else if (/promoter|stake sale|insider|pledge/.test(text)) category = "Promoter Buying & Selling";
  else if (/merger|acquir|acquisition|demerger|buyout|stake/.test(text)) category = "Mergers & Acquisitions";
  else if (/f&o|futures|options|expiry|nifty|bank nifty/.test(text)) category = "F&O News";
  else if (/sme|emerge/.test(text)) category = "SME Companies";
  else if (/pli|budget|ministry|cabinet|subsidy|policy|tax|gst/.test(text)) category = "Government Policies";
  else if (/fed|us market|wall street|nasdaq|crude|global|china|europe/.test(text)) category = "Global Market Impact";
  else if (/bse|nse|filing|exchange/.test(text)) category = "NSE/BSE Filings";
  else if (/defence|hal|bel|missile|order win/.test(text)) category = "Defence";
  else if (/bank|nbfc|hdfc|icici|sbi/.test(text)) category = "Banking & Finance";
  else if (/pharma|usfda|drug|hospital/.test(text)) category = "Healthcare & Pharma";
  else if (/infra|highway|rail|port|l&t/.test(text)) category = "Infrastructure";
  else if (/it |infosys|tcs|wipro|software|ai /.test(text)) category = "IT & Technology";
  else if (/power|solar|energy|oil|gas|ntpc/.test(text)) category = "Energy & Power";

  // Sectors
  const matchedSectors = [];
  for (const sk of SECTOR_KEYWORDS) {
    if (sk.keys.some((k) => text.includes(k))) {
      matchedSectors.push(sk.sector);
    }
  }
  if (matchedSectors.length === 0) matchedSectors.push("Banking");

  // Companies
  const affectedCompanies = [];
  for (const c of COMPANY_DICT) {
    if (c.keys.some((k) => text.includes(k))) {
      affectedCompanies.push({
        symbol: c.symbol,
        name: c.name,
        sector: c.sector,
        marketCapTier: c.cap,
        isFno: c.fno,
        impactDirection: "Neutral",
        exposureType: "Direct",
        reason: `Directly referenced in headline/announcement regarding ${category}.`,
      });
    }
  }

  // Sentiment (independent of impact)
  const bullWords = ["surge", "jumps", "rises", "wins", "bags", "order", "approval", "growth", "beats", "record", "expansion", "dividend", "bonus", "buyback", "upgrade", "rally", "strong", "profit up", "launches"];
  const bearWords = ["falls", "drops", "slumps", "loss", "penalty", "fine", "probe", "sebi notice", "usfda", "warning", "downgrade", "cuts", "resigns", "delay", "weak", "default", "miss", "decline"];
  let bullHits = bullWords.filter((w) => text.includes(w)).length;
  let bearHits = bearWords.filter((w) => text.includes(w)).length;

  let sentiment = "Neutral";
  if (bullHits > 0 && bearHits > 0) sentiment = "Mixed";
  else if (bullHits > bearHits) sentiment = "Bullish";
  else if (bearHits > bullHits) sentiment = "Bearish";

  // Update affected company directions
  for (const ac of affectedCompanies) {
    ac.impactDirection = sentiment === "Bullish" ? "Positive" : sentiment === "Bearish" ? "Negative" : "Neutral";
  }

  // Impact Score (0-100) independent of sentiment
  let score = 42;
  const reasons = [];
  if (affectedCompanies.length > 0) {
    score += 14;
    reasons.push(`Direct NSE company linkage (${affectedCompanies.map((c) => c.symbol).join(", ")})`);
  }
  if (/order|contract|crore|billion|rbi|sebi|q[1-4]|results|merger|acquisition|usfda|policy/.test(text)) {
    score += 22;
    reasons.push("Material financial, regulatory, or earnings event");
  }
  if (/nifty|sensex|fii|dii|ipo|rate|gdp|inflation/.test(text)) {
    score += 12;
    reasons.push("Broad market or macro liquidity relevance");
  }
  if (/official|nse|bse|pib|rbi|sebi/.test(text)) {
    score += 8;
    reasons.push("Official exchange/regulatory source weight");
  }
  score = Math.max(15, Math.min(96, score));

  const lowMax = config?.lowImpactMax ?? 39;
  const highMin = config?.highImpactMin ?? 70;
  const impactLevel = score >= highMin ? "High" : score > lowMax ? "Medium" : "Low";
  const impactDuration =
    /order|capacity|policy|merger|expansion|rbi|capex|ipo/.test(text)
      ? "Both"
      : /intraday|bulk deal|f&o|expiry/.test(text)
      ? "Short-term"
      : "Long-term";

  const isOfficial = /nse|bse|rbi|sebi|pib|exchange filing/i.test(sourceName);
  const aiConfidence = affectedCompanies.length > 0 || reasons.length >= 2 ? "High" : reasons.length === 1 ? "Medium" : "Uncertain";

  const cleanTitle = headline.replace(/\s+-\s+[^-]+$/, "").trim();
  const primarySym = affectedCompanies[0]?.symbol || matchedSectors[0];

  return {
    category,
    sectors: matchedSectors.slice(0, 3),
    affectedCompanies,
    sentiment,
    impactScore: score,
    impactLevel,
    impactDuration,
    directOrIndirect: affectedCompanies.length > 0 ? "Direct" : "Indirect",
    impactExplanation:
      reasons.length > 0
        ? `Scored ${score}/100 (${impactLevel}): ${reasons.join("; ")}. Note: Impact measures materiality, not price direction.`
        : `Scored ${score}/100 (${impactLevel}): General market update with limited direct earnings disclosure.`,
    aiSummary: `${cleanTitle}. Tracked under ${category} (${matchedSectors.join(", ")}) with ${sentiment.toLowerCase()} tone and ${impactLevel.toLowerCase()} business materiality.`,
    aiAnalysis: {
      whatHappened: cleanTitle,
      whyItMatters: `This ${category.toLowerCase()} development affects sentiment and earnings expectations across ${matchedSectors.join(", ")}.`,
      potentialBeneficiaries:
        sentiment === "Bullish" && affectedCompanies.length > 0
          ? affectedCompanies.map((c) => `${c.name} (${c.symbol})`).join(", ")
          : `Leaders in ${matchedSectors[0]} with strong balance sheets and order visibility.`,
      potentialLosers:
        sentiment === "Bearish" && affectedCompanies.length > 0
          ? affectedCompanies.map((c) => `${c.name} (${c.symbol})`).join(", ")
          : "High-leverage or margin-sensitive peers if cost/regulatory headwinds persist.",
      whatToMonitor: `Monitor official NSE/BSE filings, management commentary, and next quarterly numbers for ${primarySym}.`,
    },
    aiConfidence,
    verificationStatus: aiConfidence === "Uncertain" || score >= 85 ? "needs_editorial_review" : "auto_verified",
    isOfficialFiling: isOfficial,
  };
}

function parseRssItems(xml, hintCategory, defaultSource = "Financial Press") {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = itemRegex.exec(xml)) !== null) {
    const block = m[1];
    const titleRaw = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
    const linkRaw = (block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "";
    const pubRaw = decodeXml(
      (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) ||
        block.match(/<dc:date>([\s\S]*?)<\/dc:date>/) ||
        block.match(/<published>([\s\S]*?)<\/published>/) ||
        block.match(/<updated>([\s\S]*?)<\/updated>/) ||
        [])[1] || ""
    );
    const descRaw = (block.match(/<description>([\s\S]*?)<\/description>/) || [])[1] || "";
    const sourceRaw = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || defaultSource;

    const headline = decodeXml(titleRaw).replace(/\s+-\s+[^-]+$/, "").trim();
    const source = decodeXml(sourceRaw) || "Market Feed";
    const link = decodeXml(linkRaw);
    if (!headline || !link || isNoiseHeadline(headline)) continue;
    const rawDesc = decodeXml(descRaw)
      .replace(headline, "")
      .replace(new RegExp(`\\b${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), "")
      .replace(/^\s*[-–|:]+\s*/, "")
      .trim();
    const parsedPub = pubRaw ? new Date(pubRaw) : null;
    const publishedAt =
      parsedPub && !Number.isNaN(parsedPub.getTime())
        ? parsedPub.toISOString()
        : new Date().toISOString();
    items.push({
      headline,
      description: rawDesc.length > 25 ? rawDesc : "",
      source,
      sourceUrl: link,
      publishedAt,
      hintCategory,
    });
  }
  return items;
}

export function triggerBackgroundCollect(force = false) {
  if (activeCollectPromise) return activeCollectPromise;
  activeCollectPromise = collectAndProcessNews(force)
    .catch(() => {})
    .finally(() => {
      activeCollectPromise = null;
    });
  return activeCollectPromise;
}

export async function getDbInstant() {
  const db = ensureDb();
  if (!db) throw new Error("Failed to initialize StoxNews DB");
  if (!db.config.pubDateFixedV2 || db.articles.length === 0) {
    return await collectAndProcessNews(true);
  }
  const lastTs = db.config.lastCollectedAt ? new Date(db.config.lastCollectedAt).getTime() : 0;
  if (Date.now() - lastTs > 3 * 60 * 1000) {
    void triggerBackgroundCollect(false);
  }
  return db;
}

export async function collectAndProcessNews(force = false) {
  const db = ensureDb();
  if (!db) throw new Error("Failed to initialize StoxNews DB");

  // Always purge any legacy noisy SEO quote headlines or broken pubDate=collectedAt entries
  if (!db.config.pubDateFixedV2) {
    db.articles = [];
    db.config.lastCollectedAt = null;
    db.config.pubDateFixedV2 = true;
  } else {
    db.articles = (db.articles || []).filter((a) => !isNoiseHeadline(a.headline));
  }

  const lastTs = db.config.lastCollectedAt ? new Date(db.config.lastCollectedAt).getTime() : 0;
  if (!force && db.articles.length >= 10 && Date.now() - lastTs < 3 * 60 * 1000) {
    return db;
  }

  let collected = [];
  try {
    const responses = await Promise.allSettled(
      RSS_FEEDS.map(async (f) => {
        const res = await fetch(f.url, { headers: { "User-Agent": UA } });
        if (!res.ok) throw new Error(`RSS ${res.status}`);
        const xml = await res.text();
        return parseRssItems(xml, f.hintCategory, f.defaultSource || "Financial Press").slice(0, 15);
      })
    );
    for (const r of responses) {
      if (r.status === "fulfilled") collected.push(...r.value);
    }
    db.config.totalRuns = (db.config.totalRuns || 0) + 1;
  } catch {
    db.config.failedRuns = (db.config.failedRuns || 0) + 1;
  }

  // Deduplicate against existing + current batch
  const existingNorms = db.articles.map((a) => ({
    hash: a.externalHash,
    norm: a.normalizedHeadline,
  }));

  const newArticles = [];
  for (const item of collected) {
    const norm = normalizeHeadline(item.headline);
    const hash = crypto.createHash("sha1").update(norm).digest("hex").slice(0, 16);
    if (existingNorms.some((e) => e.hash === hash || jaccardSimilarity(e.norm, norm) >= 0.58)) {
      continue;
    }
    existingNorms.push({ hash, norm });

    const ai = classifyNewsItem(item.headline, item.source, item.hintCategory, db.config);
    newArticles.push({
      id: `sn-${hash}`,
      externalHash: hash,
      headline: item.headline,
      description: item.description || "",
      normalizedHeadline: norm,
      source: item.source,
      sourceUrl: item.sourceUrl,
      isOfficialFiling: ai.isOfficialFiling,
      publishedAt: item.publishedAt,
      collectedAt: new Date().toISOString(),
      category: ai.category,
      sectors: ai.sectors,
      affectedCompanies: ai.affectedCompanies,
      sentiment: ai.sentiment,
      impactScore: ai.impactScore,
      impactLevel: ai.impactLevel,
      impactDuration: ai.impactDuration,
      directOrIndirect: ai.directOrIndirect,
      impactExplanation: ai.impactExplanation,
      aiSummary: ai.aiSummary,
      aiAnalysis: ai.aiAnalysis,
      aiConfidence: ai.aiConfidence,
      verificationStatus: ai.verificationStatus,
      status: "published",
      isBreaking: ai.impactScore >= 75,
      isFeatured: ai.impactScore >= 82,
      views: 0,
      shares: 0,
    });
    if (newArticles.length >= 45) break;
  }

  if (newArticles.length > 0) {
    db.articles = [...newArticles, ...db.articles]
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 250);
  }
  db.config.lastCollectedAt = new Date().toISOString();
  saveDb(db);
  return db;
}

const marketSnapshotCache = new Map();

async function fetchYahooChartQuote(symbol, targetDate = "") {
  const hosts = ["query1.finance.yahoo.com", "query2.finance.yahoo.com"];
  for (const host of hosts) {
    const url = `https://${host}/v8/finance/chart/${encodeURIComponent(symbol)}?range=1mo&interval=1d`;
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) continue;
      const json = await res.json();
      const result = json?.chart?.result?.[0];
      if (!result) continue;

      const meta = result.meta || {};
      const timestamps = result.timestamp || [];
      const quote = result.indicators?.quote?.[0] || {};
      const closes = quote.close || [];
      const volumes = quote.volume || [];

      const rows = [];
      for (let i = 0; i < timestamps.length; i++) {
        const c = closes[i];
        if (typeof c === "number" && !Number.isNaN(c)) {
          const dt = new Date(timestamps[i] * 1000);
          const istDate = formatIstDate(new Date(dt.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })));
          rows.push({ date: istDate, close: c, volume: volumes[i] || 0 });
        }
      }

      if (rows.length === 0 && typeof meta.regularMarketPrice === "number") {
        const prev = meta.chartPreviousClose || meta.previousClose || meta.regularMarketPrice;
        const chg = meta.regularMarketPrice - prev;
        const pct = prev ? (chg / prev) * 100 : 0;
        return {
          symbol,
          name: meta.shortName || symbol,
          price: Number(meta.regularMarketPrice.toFixed(2)),
          change: Number(chg.toFixed(2)),
          changePct: Number(pct.toFixed(2)),
          volume: meta.regularMarketVolume || 0,
        };
      }

      if (rows.length === 0) continue;

      let idx = rows.length - 1;
      if (targetDate) {
        const exactIdx = rows.findIndex((r) => r.date === targetDate);
        if (exactIdx >= 0) idx = exactIdx;
        else {
          for (let i = rows.length - 1; i >= 0; i--) {
            if (rows[i].date <= targetDate) {
              idx = i;
              break;
            }
          }
        }
      }

      const cur = rows[idx];
      const prev = idx > 0 ? rows[idx - 1].close : meta.chartPreviousClose || cur.close;
      const chg = cur.close - prev;
      const pct = prev ? (chg / prev) * 100 : 0;

      return {
        symbol,
        name: meta.shortName || symbol,
        price: Number(cur.close.toFixed(2)),
        change: Number(chg.toFixed(2)),
        changePct: Number(pct.toFixed(2)),
        volume: cur.volume || 0,
      };
    } catch {
      // try next host
    }
  }
  return null;
}

async function mapBatched(items, batchSize, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const res = await Promise.all(chunk.map(fn));
    out.push(...res);
  }
  return out;
}

export async function getMarketSnapshot(targetDate = "") {
  const cacheKey = targetDate || "latest";
  const hit = marketSnapshotCache.get(cacheKey);
  if (hit && Date.now() < hit.exp) return hit.val;

  const indexMeta = [
    { sym: "^NSEI", label: "Nifty 50" },
    { sym: "^BSESN", label: "Sensex" },
    { sym: "^NSEBANK", label: "Bank Nifty" },
    { sym: "^CNXMID", label: "Nifty Midcap" },
    { sym: "^CNXSC", label: "Nifty Smallcap" },
  ];
  const stockSyms = [
    "RELIANCE.NS", "TCS.NS", "HDFCBANK.NS", "ICICIBANK.NS", "INFY.NS",
    "SBIN.NS", "BHARTIARTL.NS", "LT.NS", "HAL.NS", "BEL.NS",
    "TATAMOTORS.NS", "SUNPHARMA.NS", "ITC.NS", "NTPC.NS", "BAJFINANCE.NS",
  ];

  const indexQuotes = await mapBatched(indexMeta, 3, (m) => fetchYahooChartQuote(m.sym, targetDate));
  const stockQuotes = await mapBatched(stockSyms, 4, (s) => fetchYahooChartQuote(s, targetDate));

  const indices = indexMeta.map((m, i) => {
    const q = indexQuotes[i];
    if (!q) {
      return { symbol: m.sym, name: m.label, price: null, change: null, changePct: null, unavailable: true };
    }
    return {
      symbol: m.sym,
      name: m.label,
      price: q.price,
      change: q.change,
      changePct: q.changePct,
      unavailable: false,
    };
  });

  const stocks = stockQuotes
    .filter(Boolean)
    .map((q) => ({
      symbol: q.symbol.replace(".NS", ""),
      name: q.name,
      price: q.price,
      changePct: q.changePct,
      volume: q.volume || 0,
    }));

  const sortedByChange = [...stocks].sort((a, b) => b.changePct - a.changePct);
  const sortedByVol = [...stocks].sort((a, b) => b.volume - a.volume);

  const payload = {
    asOf: new Date().toISOString(),
    indices,
    topGainers: sortedByChange.slice(0, 4),
    topLosers: [...sortedByChange].reverse().slice(0, 4),
    mostActive: sortedByVol.slice(0, 4),
  };
  marketSnapshotCache.set(cacheKey, { val: payload, exp: Date.now() + 5 * 60 * 1000 });
  return payload;
}

export async function getSectorImpact(tradingDate = "") {
  const db = await getDbInstant();
  let published = db.articles.filter((a) => a.status === "published" && isTradingDay(getArticleIstDate(a.publishedAt)));
  if (tradingDate && tradingDate !== "ALL") {
    const exact = published.filter((a) => getArticleIstDate(a.publishedAt) === tradingDate);
    if (exact.length > 0) published = exact;
    else published = [];
  }

  return SECTORS.map((sector) => {
    const items = published.filter((a) => a.sectors.includes(sector));
    const pos = items.filter((a) => a.sentiment === "Bullish").length;
    const neg = items.filter((a) => a.sentiment === "Bearish").length;
    const neu = items.length - pos - neg;
    const avgScore = items.length
      ? Math.round(items.reduce((s, a) => s + a.impactScore, 0) / items.length)
      : 0;
    const overall = pos > neg ? "Bullish" : neg > pos ? "Bearish" : "Neutral";
    const companies = [];
    const seenSym = new Set();
    for (const it of items) {
      for (const c of it.affectedCompanies) {
        if (!seenSym.has(c.symbol)) {
          seenSym.add(c.symbol);
          companies.push(c.symbol);
        }
      }
    }
    return {
      sector,
      newsCount: items.length,
      positiveCount: pos,
      negativeCount: neg,
      neutralCount: neu,
      avgImpactScore: avgScore,
      overallSentiment: overall,
      affectedCompanies: companies.slice(0, 6),
      latestNews: items[0]
        ? { id: items[0].id, headline: items[0].headline, publishedAt: items[0].publishedAt, impactScore: items[0].impactScore }
        : null,
    };
  });
}

export async function getRadarEvents() {
  const db = await getDbInstant();
  const nextSession = getNextTradingSessionDate();
  const baseDate = new Date(`${nextSession}T00:00:00+05:30`);

  const addDays = (offset) => {
    const d = new Date(baseDate.getTime());
    d.setDate(d.getDate() + offset);
    return formatIstDate(d);
  };

  // Derive live corporate/regulatory radar from collected news + official calendar structure
  const published = db.articles.filter((a) => a.status === "published");
  const dynamicEvents = published.slice(0, 8).map((a, idx) => {
    const comp = a.affectedCompanies[0];
    return {
      id: `rad-${a.id}`,
      title: a.headline,
      companyName: comp?.name || `${a.sectors[0]} Sector Watch`,
      nseSymbol: comp?.symbol || null,
      sector: comp?.sector || a.sectors[0],
      eventDate: idx < 3 ? nextSession : addDays((idx % 5) + 1),
      eventTime: "Time not announced",
      category: a.category,
      source: a.source,
      sourceUrl: a.sourceUrl,
      importance: a.impactLevel,
      investorRelevance: a.aiAnalysis.whatToMonitor,
    };
  });

  // Always include verified RBI/NSE structural calendar items where time is officially unannounced unless specified
  const macroItems = [
    {
      id: "rad-nse-fii-dii",
      title: "NSE Provisional FII / DII Cash Market Activity Release",
      companyName: "NSE Market-Wide",
      nseSymbol: "NIFTY",
      sector: "Banking",
      eventDate: nextSession,
      eventTime: "After 18:00 IST (Post-Market)",
      category: "Bulk & Block Deals",
      source: "NSE India",
      sourceUrl: "https://www.nseindia.com/reports/fii-dii",
      importance: "High",
      investorRelevance: "Tracks institutional cash flow direction across large-cap & mid-cap indices.",
    },
    {
      id: "rad-sebi-filings",
      title: "NSE Corporate Announcements & Board Meeting Filings Watch",
      companyName: "All NSE Listed Companies",
      nseSymbol: null,
      sector: "NBFC",
      eventDate: nextSession,
      eventTime: "Time not announced",
      category: "Board meetings",
      source: "NSE Corporate Filings",
      sourceUrl: "https://www.nseindia.com/companies-listing/corporate-filings-announcements",
      importance: "Medium",
      investorRelevance: "Monitor dividend, bonus, split, and quarterly result board intimations.",
    },
  ];

  return {
    nextTradingSession: nextSession,
    timezone: "Asia/Kolkata",
    events: [...macroItems, ...dynamicEvents],
  };
}

export async function generateBriefingSlot(slot, requestedDate = "") {
  const db = await getDbInstant();
  const recentTradingSessions = getRecentTradingSessions(10);
  const activeTradingDate =
    requestedDate && isTradingDay(requestedDate) ? requestedDate : getLastTradingSessionDate();
  const market = await getMarketSnapshot(activeTradingDate);
  const sectors = await getSectorImpact(requestedDate ? activeTradingDate : "");
  const radar = await getRadarEvents();

  const tradingArticles = db.articles.filter(
    (a) => a.status === "published" && isTradingDay(getArticleIstDate(a.publishedAt))
  );
  const dateMatched = tradingArticles.filter((a) => getArticleIstDate(a.publishedAt) === activeTradingDate);
  const pool = dateMatched.length > 0 ? dateMatched : tradingArticles;

  const topNews = [...pool]
    .sort((a, b) => b.impactScore - a.impactScore)
    .slice(0, 5);

  const topSectors = [...sectors].sort((a, b) => b.newsCount - a.newsCount).slice(0, 3);

  const slotMeta = {
    morning: { time: "08:30 AM IST", title: "Morning Briefing – Prepare for Market" },
    midday: { time: "12:30 PM IST", title: "Midday Market Pulse – Live Developments" },
    closing: { time: "04:00 PM IST", title: "Closing Bell – Today's Market Summary" },
    evening_radar: { time: "06:00 PM IST", title: "Evening Radar – Tomorrow's Watchlist" },
  }[slot] || { time: "08:30 AM IST", title: "Morning Briefing" };

  const briefing = {
    slot,
    date: activeTradingDate,
    recentTradingSessions,
    scheduleTime: slotMeta.time,
    title: slotMeta.title,
    generatedAt: new Date().toISOString(),
    indices: market.indices,
    topGainers: market.topGainers,
    topLosers: market.topLosers,
    stocksInFocus: topNews
      .flatMap((n) => n.affectedCompanies.map((c) => ({ symbol: c.symbol, name: c.name, reason: n.headline, sentiment: n.sentiment })))
      .slice(0, 6),
    keyDevelopments: topNews.map((n) => ({
      id: n.id,
      headline: n.headline,
      category: n.category,
      impactScore: n.impactScore,
      sentiment: n.sentiment,
      source: n.source,
    })),
    activeSectors: topSectors.map((s) => ({ sector: s.sector, newsCount: s.newsCount, sentiment: s.overallSentiment })),
    nextSessionEventsCount: radar.events.filter((e) => e.eventDate === radar.nextTradingSession).length,
    risksToWatch: topNews
      .filter((n) => n.sentiment === "Bearish" || n.sentiment === "Mixed")
      .map((n) => n.headline)
      .slice(0, 3),
  };

  db.briefings[`${activeTradingDate}:${slot}`] = briefing;
  saveDb(db);
  return briefing;
}

export async function getMarketWrapped(requestedDate = "") {
  const db = await getDbInstant();
  const recentTradingSessions = getRecentTradingSessions(10);
  const activeTradingDate =
    requestedDate && isTradingDay(requestedDate) ? requestedDate : getLastTradingSessionDate();
  const market = await getMarketSnapshot(activeTradingDate);
  const sectors = await getSectorImpact(requestedDate ? activeTradingDate : "");

  // Only include news published on valid NSE trading days (not holidays/weekends)
  const tradingArticles = db.articles.filter(
    (a) => a.status === "published" && isTradingDay(getArticleIstDate(a.publishedAt))
  );
  const dateMatched = tradingArticles.filter((a) => getArticleIstDate(a.publishedAt) === activeTradingDate);
  const published = requestedDate ? dateMatched : dateMatched.length > 0 ? dateMatched : tradingArticles;

  const topNews = [...published].sort((a, b) => b.impactScore - a.impactScore).slice(0, 5);
  const posStories = published.filter((a) => a.sentiment === "Bullish");
  const negStories = published.filter((a) => a.sentiment === "Bearish");

  const sortedSectors = [...sectors].filter((s) => s.newsCount > 0).sort((a, b) => (b.positiveCount - b.negativeCount) - (a.positiveCount - a.negativeCount));

  const wrapped = {
    tradingDate: activeTradingDate,
    recentTradingSessions,
    generatedAt: new Date().toISOString(),
    indices: market.indices,
    bestNewsSector: sortedSectors[0] || null,
    worstNewsSector: sortedSectors[sortedSectors.length - 1] || null,
    topGainers: market.topGainers,
    topLosers: market.topLosers,
    mostActive: market.mostActive,
    topNews: topNews.map((n) => ({
      id: n.id,
      headline: n.headline,
      source: n.source,
      category: n.category,
      sentiment: n.sentiment,
      impactScore: n.impactScore,
    })),
    biggestPositive: posStories[0] ? { id: posStories[0].id, headline: posStories[0].headline } : null,
    biggestNegative: negStories[0] ? { id: negStories[0].id, headline: negStories[0].headline } : null,
    sentimentDistribution: {
      bullish: posStories.length,
      bearish: negStories.length,
      neutral: published.length - posStories.length - negStories.length,
      total: published.length,
    },
  };

  db.wrapped[activeTradingDate] = wrapped;
  saveDb(db);
  return wrapped;
}

export function getPolls() {
  const db = ensureDb();
  return db.polls;
}

export function votePoll(pollId, optionId, clientId) {
  const db = ensureDb();
  const poll = db.polls.find((p) => p.id === pollId);
  if (!poll) throw new Error("Poll not found");
  const voterKey = String(clientId || "anon").slice(0, 64);
  if (poll.voters[voterKey]) {
    return { alreadyVoted: true, selectedOptionId: poll.voters[voterKey], poll };
  }
  const opt = poll.options.find((o) => o.id === optionId);
  if (!opt) throw new Error("Option not found");
  opt.votes += 1;
  poll.voters[voterKey] = optionId;
  saveDb(db);
  return { alreadyVoted: false, selectedOptionId: optionId, poll };
}

export async function handleStoxNewsApi(u, req, readBodyFn) {
  const p = u.pathname;

  if (p === "/api/stoxnews/feed") {
    const db =
      u.searchParams.get("refresh") === "1"
        ? await collectAndProcessNews(true)
        : await getDbInstant();
    const includePending = u.searchParams.get("includePending") === "1";
    const cat = u.searchParams.get("category") || "";
    const sector = u.searchParams.get("sector") || "";
    const sentiment = u.searchParams.get("sentiment") || "";
    const impact = u.searchParams.get("impact") || "";
    const duration = u.searchParams.get("duration") || "";
    const symbol = (u.searchParams.get("symbol") || "").toUpperCase();
    const q = (u.searchParams.get("q") || "").trim().toLowerCase();
    const breaking = u.searchParams.get("breaking") === "1";
    const sort = u.searchParams.get("sort") || "latest";
    const page = Math.max(1, Number(u.searchParams.get("page") || 1));
    const limit = Math.min(50, Math.max(1, Number(u.searchParams.get("limit") || 12)));

    let list = db.articles.filter((a) => (includePending ? true : a.status === "published"));
    if (cat && cat !== "ALL") list = list.filter((a) => a.category === cat);
    if (sector && sector !== "ALL") list = list.filter((a) => a.sectors.includes(sector));
    if (sentiment && sentiment !== "ALL") list = list.filter((a) => a.sentiment === sentiment);
    if (impact && impact !== "ALL") list = list.filter((a) => a.impactLevel === impact);
    if (duration && duration !== "ALL") list = list.filter((a) => a.impactDuration === duration);
    if (breaking) list = list.filter((a) => a.isBreaking || a.impactScore >= 70);
    if (symbol) list = list.filter((a) => a.affectedCompanies.some((c) => c.symbol === symbol));
    if (q) {
      list = list.filter(
        (a) =>
          a.headline.toLowerCase().includes(q) ||
          a.aiSummary.toLowerCase().includes(q) ||
          a.sectors.some((s) => s.toLowerCase().includes(q)) ||
          a.affectedCompanies.some((c) => c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
      );
    }
    if (sort === "important") {
      list = [...list].sort((a, b) => b.impactScore - a.impactScore);
    }

    const total = list.length;
    const start = (page - 1) * limit;
    return {
      status: 200,
      body: {
        items: list.slice(start, start + limit),
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
        lastCollectedAt: db.config.lastCollectedAt,
        categories: NEWS_CATEGORIES,
        sectors: SECTORS,
      },
    };
  }

  if (p === "/api/stoxnews/article") {
    const id = u.searchParams.get("id") || "";
    const db = ensureDb();
    const art = db.articles.find((a) => a.id === id);
    if (!art) return { status: 404, body: { error: "Article not found" } };

    if (Array.isArray(art.fullParagraphs) && art.fullParagraphs.length > 0) {
      return {
        status: 200,
        body: { id: art.id, paragraphs: art.fullParagraphs, description: art.description || "", sourceUrl: art.sourceUrl },
      };
    }

    let paragraphs = [];
    try {
      if (art.sourceUrl && !art.sourceUrl.includes("news.google.com")) {
        const res = await fetch(art.sourceUrl, {
          headers: { "User-Agent": "Mozilla/5.0", Accept: "text/html" },
          signal: AbortSignal.timeout(6000),
        });
        if (res.ok) {
          const html = await res.text();
          const clean = html
            .replace(/<script[\s\S]*?<\/script>/gi, "")
            .replace(/<style[\s\S]*?<\/style>/gi, "")
            .replace(/<nav[\s\S]*?<\/nav>/gi, "")
            .replace(/<footer[\s\S]*?<\/footer>/gi, "");
          paragraphs = [...clean.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
            .map((m) => decodeXml(m[1]))
            .filter(
              (t) =>
                t.length > 55 &&
                !/cookie|subscribe|copyright|whatsapp|download app|all rights reserved|login \/ signup|privacy policy|terms of use|check out our/i.test(t)
            )
            .slice(0, 14);
        }
      }
    } catch {
      // fallback to description
    }

    if (paragraphs.length === 0 && art.description) {
      paragraphs = [art.description];
    }
    if (paragraphs.length > 0) {
      art.fullParagraphs = paragraphs;
      saveDb(db);
    }

    return {
      status: 200,
      body: { id: art.id, paragraphs, description: art.description || "", sourceUrl: art.sourceUrl },
    };
  }

  if (p === "/api/stoxnews/refresh") {
    const db = await collectAndProcessNews(true);
    return { status: 200, body: { ok: true, count: db.articles.length, lastCollectedAt: db.config.lastCollectedAt } };
  }

  if (p === "/api/stoxnews/sectors") {
    const date = u.searchParams.get("date") || "";
    const sectors = await getSectorImpact(date);
    return {
      status: 200,
      body: {
        sectors,
        recentTradingSessions: getRecentTradingSessions(10),
        updatedAt: new Date().toISOString(),
      },
    };
  }

  if (p === "/api/stoxnews/radar") {
    const radar = await getRadarEvents();
    return { status: 200, body: radar };
  }

  if (p === "/api/stoxnews/briefings") {
    const slot = u.searchParams.get("slot") || "all";
    const date = u.searchParams.get("date") || "";
    if (slot === "all") {
      const [morning, midday, closing, evening_radar] = await Promise.all([
        generateBriefingSlot("morning", date),
        generateBriefingSlot("midday", date),
        generateBriefingSlot("closing", date),
        generateBriefingSlot("evening_radar", date),
      ]);
      return {
        status: 200,
        body: {
          briefings: { morning, midday, closing, evening_radar },
          recentTradingSessions: getRecentTradingSessions(10),
          timezone: "Asia/Kolkata",
        },
      };
    }
    const b = await generateBriefingSlot(slot, date);
    return { status: 200, body: { briefing: b, timezone: "Asia/Kolkata" } };
  }

  if (p === "/api/stoxnews/wrapped") {
    const date = u.searchParams.get("date") || "";
    const wrapped = await getMarketWrapped(date);
    return { status: 200, body: wrapped };
  }

  if (p === "/api/stoxnews/polls" && req.method === "GET") {
    return { status: 200, body: { polls: getPolls() } };
  }

  if (p === "/api/stoxnews/polls/vote" && req.method === "POST") {
    const raw = await readBodyFn(req);
    const body = JSON.parse(raw || "{}");
    const result = votePoll(body.pollId, body.optionId, body.clientId);
    return { status: 200, body: result };
  }

  if (p === "/api/stoxnews/track" && req.method === "POST") {
    const raw = await readBodyFn(req);
    const body = JSON.parse(raw || "{}");
    const db = ensureDb();
    if (body.type === "view") {
      db.analytics.views = (db.analytics.views || 0) + 1;
      const art = db.articles.find((a) => a.id === body.newsId);
      if (art) art.views = (art.views || 0) + 1;
    } else if (body.type === "share") {
      db.analytics.shares = (db.analytics.shares || 0) + 1;
      const art = db.articles.find((a) => a.id === body.newsId);
      if (art) art.shares = (art.shares || 0) + 1;
    } else if (body.type === "fundamental") {
      db.analytics.fundamentalClicks = (db.analytics.fundamentalClicks || 0) + 1;
    }
    saveDb(db);
    return { status: 200, body: { ok: true } };
  }

  if (p === "/api/stoxnews/admin/overview") {
    const db = await getDbInstant();
    const total = db.articles.length;
    const published = db.articles.filter((a) => a.status === "published").length;
    const pending = db.articles.filter((a) => a.status === "pending" || a.verificationStatus === "needs_editorial_review").length;
    const rejected = db.articles.filter((a) => a.status === "rejected").length;
    const topViewed = [...db.articles].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
    return {
      status: 200,
      body: {
        config: db.config,
        stats: { total, published, pending, rejected, ...db.analytics },
        topViewed,
        articles: db.articles.slice(0, 60),
        polls: db.polls,
      },
    };
  }

  if (p === "/api/stoxnews/admin/action" && req.method === "POST") {
    const adminSecret = process.env.STOXNEWS_ADMIN_KEY;
    if (adminSecret && req.headers["x-admin-key"] !== adminSecret) {
      return { status: 401, body: { error: "Unauthorized" } };
    }
    const raw = await readBodyFn(req);
    const body = JSON.parse(raw || "{}");
    const db = ensureDb();

    if (body.action === "set_status" && body.newsId) {
      const art = db.articles.find((a) => a.id === body.newsId);
      if (art) {
        art.status = body.status;
        if (body.status === "published") art.verificationStatus = "editorial_approved";
      }
    } else if (body.action === "toggle_feature" && body.newsId) {
      const art = db.articles.find((a) => a.id === body.newsId);
      if (art) art.isFeatured = !art.isFeatured;
    } else if (body.action === "edit_article" && body.newsId) {
      const art = db.articles.find((a) => a.id === body.newsId);
      if (art) {
        if (body.headline) art.headline = body.headline;
        if (body.aiSummary) art.aiSummary = body.aiSummary;
        if (typeof body.impactScore === "number") {
          art.impactScore = Math.max(0, Math.min(100, body.impactScore));
          art.impactLevel =
            art.impactScore >= db.config.highImpactMin
              ? "High"
              : art.impactScore > db.config.lowImpactMax
              ? "Medium"
              : "Low";
        }
        if (body.sentiment) art.sentiment = body.sentiment;
        art.verificationStatus = "editorial_approved";
      }
    } else if (body.action === "delete_article" && body.newsId) {
      db.articles = db.articles.filter((a) => a.id !== body.newsId);
    } else if (body.action === "update_config") {
      if (typeof body.aiEnabled === "boolean") db.config.aiEnabled = body.aiEnabled;
      if (typeof body.lowImpactMax === "number") db.config.lowImpactMax = body.lowImpactMax;
      if (typeof body.highImpactMin === "number") db.config.highImpactMin = body.highImpactMin;
    } else if (body.action === "create_poll" && body.question && Array.isArray(body.options)) {
      db.polls.unshift({
        id: `poll-${Date.now()}`,
        date: formatIstDate(),
        question: body.question,
        pollType: "custom",
        isActive: true,
        options: body.options.filter(Boolean).map((lbl, i) => ({ id: `opt-${i}`, label: String(lbl), votes: 0 })),
        voters: {},
      });
    } else if (body.action === "generate_slot" && body.slot) {
      await generateBriefingSlot(body.slot);
      return { status: 200, body: { ok: true } };
    }

    db.adminLogs.unshift({ action: body.action, newsId: body.newsId || null, at: new Date().toISOString() });
    db.adminLogs = db.adminLogs.slice(0, 50);
    saveDb(db);
    return { status: 200, body: { ok: true } };
  }

  return null;
}

// Background IST Daily Engagement Scheduler (runs immediately on boot + every 3 min)
export function startStoxNewsScheduler() {
  setTimeout(() => {
    void triggerBackgroundCollect(true);
  }, 1000);
  setInterval(async () => {
    try {
      const ist = getIstNow();
      const hhmm = ist.getHours() * 100 + ist.getMinutes();
      await triggerBackgroundCollect(false);
      if (hhmm >= 830 && hhmm < 840) await generateBriefingSlot("morning");
      if (hhmm >= 1230 && hhmm < 1240) await generateBriefingSlot("midday");
      if (hhmm >= 1600 && hhmm < 1610) {
        await generateBriefingSlot("closing");
        await getMarketWrapped();
      }
      if (hhmm >= 1800 && hhmm < 1810) await generateBriefingSlot("evening_radar");
    } catch {
      // keep scheduler resilient
    }
  }, 3 * 60 * 1000);
}
