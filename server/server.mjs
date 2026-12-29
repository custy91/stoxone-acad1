import { handleStoxNewsApi, startStoxNewsScheduler } from "./stoxnews-engine.mjs";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { URL } from "node:url";

const SITE_DIR =
  process.env.SITE_DIR ||
  (fs.existsSync("/srv/site") ? "/srv/site" : path.resolve(process.cwd(), "out"));
const PORT = Number(process.env.PORT || 3000);
const MARKETLAB_PORT = Number(process.env.MARKETLAB_PORT || 8810);

function startMarketLab() {
  const mlDir = path.resolve(process.cwd(), "marketlab");
  const appPy = path.join(mlDir, "app.py");
  if (!fs.existsSync(appPy)) return;
  const venvPy = path.join(mlDir, ".venv", "bin", "python3");
  const pyBin = fs.existsSync(venvPy) ? venvPy : "python3";

  const launch = () => {
    const child = spawn(pyBin, [appPy], {
      cwd: mlDir,
      env: { ...process.env, MARKETLAB_PORT: String(MARKETLAB_PORT), PYTHONUNBUFFERED: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    });
    child.stdout?.on("data", (d) => process.stdout.write(`[marketlab] ${d}`));
    child.stderr?.on("data", (d) => process.stderr.write(`[marketlab] ${d}`));
    child.on("exit", (code) => {
      console.error(`[marketlab] exited (${code}), restarting in 5s...`);
      setTimeout(launch, 5000);
    });
  };
  launch();
}

function isMarketLabPath(pathname) {
  if (pathname === "/marketlab" || pathname.startsWith("/marketlab/")) return true;
  if (pathname === "/smart.html" || pathname === "/sector.html" || pathname === "/lab.html") return true;
  const prefixes = ["/api/rt/", "/api/sm/", "/api/lab/"];
  if (prefixes.some((p) => pathname.startsWith(p))) return true;
  const exacts = ["/api/research", "/api/status", "/api/horizon", "/api/sector", "/api/stock", "/api/search", "/api/chart", "/api/tick"];
  return exacts.includes(pathname);
}

function proxyToMarketLab(req, res, u) {
  let targetPath = u.pathname + u.search;
  if (u.pathname === "/marketlab" || u.pathname === "/marketlab/") {
    targetPath = "/" + u.search;
  } else if (u.pathname.startsWith("/marketlab/")) {
    targetPath = u.pathname.slice("/marketlab".length) + u.search;
  }

  const proxyReq = http.request(
    {
      hostname: "127.0.0.1",
      port: MARKETLAB_PORT,
      path: targetPath,
      method: req.method,
      headers: { ...req.headers, host: `127.0.0.1:${MARKETLAB_PORT}` },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
      proxyRes.pipe(res);
    }
  );
  proxyReq.on("error", () => {
    if (!res.headersSent) {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "MarketLab service is starting up, please retry in a moment." }));
    }
  });
  req.pipe(proxyReq);
}
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

const cache = new Map();
function getCache(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.exp) {
    cache.delete(key);
    return null;
  }
  return hit.val;
}
function setCache(key, val, ttlMs = 300000) {
  if (cache.size > 400) cache.clear();
  cache.set(key, { val, exp: Date.now() + ttlMs });
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function parseNum(str) {
  if (!str) return 0;
  const cleaned = str.replace(/[₹,%Cr\s,]/g, "");
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function parseScreenerHtml(html) {
  const ratios = {};
  const titleMatch = html.match(/<h1[^>]*class="[^"]*h2[^"]*"[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const companyName = titleMatch ? stripTags(titleMatch[1]) : "";

  const topBlock = html.match(/<ul id="top-ratios"[\s\S]*?<\/ul>/i)?.[0] || "";
  const liMatches = [...topBlock.matchAll(/<li[\s\S]*?<span class="name">([\s\S]*?)<\/span>[\s\S]*?<span class="[^"]*value[^"]*">([\s\S]*?)<\/li>/gi)];
  for (const m of liMatches) {
    const k = stripTags(m[1]);
    const v = stripTags(m[2]);
    ratios[k] = v;
  }

  const aboutMatch = html.match(/class="[^"]*about[^"]*"[\s\S]*?<p>([\s\S]*?)<\/p>/i);
  const about = aboutMatch ? stripTags(aboutMatch[1]) : "";

  const prosBlock = html.match(/class="pros"[\s\S]*?<ul>([\s\S]*?)<\/ul>/i)?.[1] || "";
  const pros = [...prosBlock.matchAll(/<li>([\s\S]*?)<\/li>/gi)].map((m) => stripTags(m[1]));

  const consBlock = html.match(/class="cons"[\s\S]*?<ul>([\s\S]*?)<\/ul>/i)?.[1] || "";
  const cons = [...consBlock.matchAll(/<li>([\s\S]*?)<\/li>/gi)].map((m) => stripTags(m[1]));

  // Parse Profit & Loss table (last 5 columns)
  const plSection = html.match(/<section id="profit-loss"[\s\S]*?<table[\s\S]*?<\/table>/i)?.[0] || "";
  const plHeaders = [...(plSection.match(/<thead>([\s\S]*?)<\/thead>/i)?.[1] || "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) =>
    stripTags(m[1])
  );
  const plRows = {};
  const plBody = plSection.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
  for (const tr of plBody.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => stripTags(c[1]));
    if (cells.length > 1) {
      const label = cells[0].replace(/\s*\+\s*$/, "").trim();
      plRows[label] = cells.slice(1);
    }
  }

  const years = plHeaders.slice(1);
  const findRow = (...keys) => {
    for (const k of keys) {
      for (const [rk, rv] of Object.entries(plRows)) {
        if (rk.toLowerCase() === k || rk.toLowerCase().startsWith(k + " ")) return rv;
      }
    }
    return [];
  };
  const salesArr = findRow("sales", "revenue", "interest");
  const ebitdaArr = findRow("operating profit", "financing profit");
  const opmArr = findRow("opm %", "financing margin %");
  const patArr = findRow("net profit", "profit after tax");

  const fiscalIndices = years
    .map((y, idx) => (y && y.toUpperCase() !== "TTM" ? idx : -1))
    .filter((idx) => idx >= 0)
    .slice(-5);

  const history = fiscalIndices.map((i) => ({
    year: years[i],
    revenueCr: parseNum(salesArr[i]),
    ebitdaCr: parseNum(ebitdaArr[i]),
    patCr: parseNum(patArr[i]),
    opmPct: parseNum(opmArr[i]),
  }));

  // Fallback CAGR computation from history if compounded tables are absent
  const calcCagr = (start, end, yrs) =>
    start > 0 && end > 0 && yrs > 0 ? Number(((Math.pow(end / start, 1 / yrs) - 1) * 100).toFixed(1)) : 0;

  // Parse Shareholding Pattern
  const shSection = html.match(/<section id="shareholding"[\s\S]*?<table[\s\S]*?<\/table>/i)?.[0] || "";
  const shBody = shSection.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
  const shareholding = { promoters: 0, fii: 0, dii: 0, public: 0 };
  for (const tr of shBody.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => stripTags(c[1]));
    if (cells.length > 1) {
      const name = cells[0].toLowerCase();
      const latest = parseNum(cells[cells.length - 1]);
      if (name.includes("promoter")) shareholding.promoters = latest;
      else if (name.includes("fii")) shareholding.fii = latest;
      else if (name.includes("dii")) shareholding.dii = latest;
      else if (name.includes("public")) shareholding.public = latest;
    }
  }

  // Sales & Profit Growth CAGR from Screener.in compounded tables (null if "%"/unavailable)
  const parsePctOrNull = (raw) => {
    if (!raw) return null;
    const cleaned = raw.replace(/[\s,%]/g, "");
    if (!cleaned) return null;
    const n = Number.parseFloat(cleaned);
    return Number.isFinite(n) ? n : null;
  };
  const growth = {
    salesCagr3Y: null,
    patCagr3Y: null,
    salesCagr5Y: null,
    patCagr5Y: null,
    salesYoy: null,
    patYoy: null,
  };
  for (const m of html.matchAll(/Compounded Sales Growth[\s\S]*?<\/table>/gi)) {
    const t = m[0];
    const y3 = t.match(/3 Years:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    const y5 = t.match(/5 Years:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    const ttm = t.match(/TTM:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    if (y3 !== undefined) growth.salesCagr3Y = parsePctOrNull(y3);
    if (y5 !== undefined) growth.salesCagr5Y = parsePctOrNull(y5);
    if (ttm !== undefined) growth.salesYoy = parsePctOrNull(ttm);
  }
  for (const m of html.matchAll(/Compounded Profit Growth[\s\S]*?<\/table>/gi)) {
    const t = m[0];
    const y3 = t.match(/3 Years:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    const y5 = t.match(/5 Years:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    const ttm = t.match(/TTM:[\s\S]*?<td[^>]*>([^<]+)<\/td>/i)?.[1];
    if (y3 !== undefined) growth.patCagr3Y = parsePctOrNull(y3);
    if (y5 !== undefined) growth.patCagr5Y = parsePctOrNull(y5);
    if (ttm !== undefined) growth.patYoy = parsePctOrNull(ttm);
  }
  if (growth.salesCagr3Y === null && history.length >= 4) {
    const start = history[history.length - 4].revenueCr;
    const end = history[history.length - 1].revenueCr;
    if (start > 0 && end === 0) growth.salesCagr3Y = -100;
    else if (start > 0 && end > 0) growth.salesCagr3Y = Number(((Math.pow(end / start, 1 / 3) - 1) * 100).toFixed(0));
  }
  if (growth.patCagr3Y === null && history.length >= 4) {
    const start = history[history.length - 4].patCr;
    const end = history[history.length - 1].patCr;
    if (start > 0 && end > 0) growth.patCagr3Y = Number(((Math.pow(end / start, 1 / 3) - 1) * 100).toFixed(0));
  }
  if (growth.salesCagr5Y === null && history.length >= 4) {
    const yrs = history.length - 1;
    const start = history[0].revenueCr;
    const end = history[history.length - 1].revenueCr;
    if (start > 0 && end === 0) growth.salesCagr5Y = -100;
    else if (start > 0 && end > 0) growth.salesCagr5Y = Number(((Math.pow(end / start, 1 / yrs) - 1) * 100).toFixed(0));
  }
  if (growth.patCagr5Y === null && history.length >= 4) {
    const yrs = history.length - 1;
    const start = history[0].patCr;
    const end = history[history.length - 1].patCr;
    if (start > 0 && end > 0) growth.patCagr5Y = Number(((Math.pow(end / start, 1 / yrs) - 1) * 100).toFixed(0));
  }
  if (growth.salesYoy === null && history.length >= 2) {
    const prev = history[history.length - 2].revenueCr;
    const cur = history[history.length - 1].revenueCr;
    if (prev > 0 && cur >= 0) growth.salesYoy = Number((((cur - prev) / prev) * 100).toFixed(1));
  }
  if (growth.patYoy === null && history.length >= 2) {
    const prev = history[history.length - 2].patCr;
    const cur = history[history.length - 1].patCr;
    if (prev > 0) growth.patYoy = Number((((cur - prev) / prev) * 100).toFixed(1));
  }

  // Parse Official NSE/BSE Filings & Annual Reports from #documents (with dates, newest first)
  const docsSection = html.match(/<section id="documents"[\s\S]*?<\/section>/i)?.[0] || "";
  const filings = [];
  const monthMap = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const extractFilingDate = (txt, link) => {
    const full = txt.match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\s,]*(\d{2,4})?/i);
    if (full) {
      const day = Number(full[1]);
      const mon = monthMap[full[2].slice(0, 3).toLowerCase()];
      const yrRaw = full[3] ? Number(full[3]) : new Date().getFullYear();
      const yr = yrRaw < 100 ? 2000 + yrRaw : yrRaw;
      const d = new Date(yr, mon, day);
      return {
        dateStr: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        ts: d.getTime(),
      };
    }
    const my = txt.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})/i);
    if (my) {
      const mon = monthMap[my[1].slice(0, 3).toLowerCase()];
      const yr = Number(my[2]);
      const d = new Date(yr, mon, 15);
      return { dateStr: `${my[1].slice(0, 3)} ${yr}`, ts: d.getTime() };
    }
    const fy = txt.match(/(?:Financial Year|FY|Annual Report)\s*(20\d{2})/i) || txt.match(/\b(20\d{2})\b/) || link.match(/\b(20\d{2})\b/);
    if (fy) {
      const yr = Number(fy[1]);
      return { dateStr: `FY ${yr}`, ts: new Date(yr, 2, 31).getTime() };
    }
    return { dateStr: "Recent", ts: 0 };
  };

  for (const li of docsSection.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)) {
    const block = li[1];
    const aMatch = block.match(/<a[^>]*href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!aMatch) continue;
    const link = aMatch[1];
    const rawText = stripTags(aMatch[2]);
    const fullLiText = stripTags(block);
    if (!rawText || rawText.length < 4) continue;
    const isAr = link.includes("annual_report") || rawText.toLowerCase().includes("financial year");
    const isCredit = link.includes("crisil") || link.includes("icra") || link.includes("careratings") || rawText.toLowerCase().includes("rating");
    const { dateStr, ts } = extractFilingDate(fullLiText, link);
    filings.push({
      title: rawText.slice(0, 140),
      category: isAr ? "Annual Report" : isCredit ? "Credit Rating" : "NSE/BSE Filing",
      date: dateStr,
      ts,
      link,
    });
    if (filings.length >= 20) break;
  }
  if (filings.length === 0) {
    for (const a of docsSection.matchAll(/<a[^>]*href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const link = a[1];
      const rawText = stripTags(a[2]);
      if (!rawText || rawText.length < 4) continue;
      const isAr = link.includes("annual_report") || rawText.toLowerCase().includes("financial year");
      const isCredit = link.includes("crisil") || link.includes("icra") || link.includes("careratings") || rawText.toLowerCase().includes("rating");
      const { dateStr, ts } = extractFilingDate(rawText, link);
      filings.push({
        title: rawText.slice(0, 140),
        category: isAr ? "Annual Report" : isCredit ? "Credit Rating" : "NSE/BSE Filing",
        date: dateStr,
        ts,
        link,
      });
      if (filings.length >= 20) break;
    }
  }
  filings.sort((a, b) => (b.ts || 0) - (a.ts || 0));
  filings.splice(12);
  const isSme = docsSection.includes("SME_AR_") || html.includes("NSE SME") || html.includes("BSE SME");

  // Parse Balance Sheet (#balance-sheet) for Debt/Equity, Total Assets & 5-Year History
  const bsSection = html.match(/<section id="balance-sheet"[\s\S]*?<table[\s\S]*?<\/table>/i)?.[0] || "";
  const bsHeaders = [...(bsSection.match(/<thead>([\s\S]*?)<\/thead>/i)?.[1] || "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) =>
    stripTags(m[1])
  );
  const bsBody = bsSection.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
  const bsRows = {};
  for (const tr of bsBody.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => stripTags(c[1]));
    if (cells.length > 1) {
      const label = cells[0].replace(/\s*\+\s*$/, "").trim().toLowerCase();
      bsRows[label] = cells.slice(1);
    }
  }
  const bsYears = bsHeaders.slice(1);
  const bsIndices = bsYears
    .map((y, idx) => (y && y.toUpperCase() !== "TTM" ? idx : -1))
    .filter((idx) => idx >= 0)
    .slice(-5);
  const balanceSheetHistory = bsIndices.map((i) => ({
    year: bsYears[i],
    equityCap: parseNum(bsRows["equity capital"]?.[i]),
    reserves: parseNum(bsRows["reserves"]?.[i]),
    borrowings: parseNum(bsRows["borrowings"]?.[i]),
    otherLiab: parseNum(bsRows["other liabilities"]?.[i]),
    totalLiab: parseNum(bsRows["total liabilities"]?.[i]),
    fixedAssets: parseNum(bsRows["fixed assets"]?.[i]),
    cwip: parseNum(bsRows["cwip"]?.[i]),
    investments: parseNum(bsRows["investments"]?.[i]),
    otherAssets: parseNum(bsRows["other assets"]?.[i]),
    totalAssets: parseNum(bsRows["total assets"]?.[i]),
  }));
  const lastVal = (row) => (row && row.length ? parseNum(row[row.length - 1]) : 0);
  const equityCap = lastVal(bsRows["equity capital"]);
  const reserves = lastVal(bsRows["reserves"]);
  const borrowings = lastVal(bsRows["borrowings"]);
  const totalAssets = lastVal(bsRows["total assets"]);
  const totalEquity = equityCap + reserves;
  const debtToEquity = totalEquity > 0 ? Number((borrowings / totalEquity).toFixed(2)) : 0;

  // Interest Coverage from P&L
  const latestPat = history.length ? history[history.length - 1].patCr : 0;
  const latestEbitda = history.length ? history[history.length - 1].ebitdaCr : 0;
  const interestArr = findRow("interest");
  const depArr = findRow("depreciation");
  const latestInterest = interestArr.length ? parseNum(interestArr[interestArr.length - 1]) : 0;
  const latestDep = depArr.length ? parseNum(depArr[depArr.length - 1]) : 0;
  const latestEbit = latestEbitda - latestDep;
  const interestCoverage = latestInterest > 0 ? Number((latestEbit / latestInterest).toFixed(1)) : 0;
  const roaPct = totalAssets > 0 && latestPat !== 0 ? Number(((latestPat / totalAssets) * 100).toFixed(2)) : 0;

  // Parse Cash Flow (#cash-flow) for CFO, FCF & 5-Year History
  const cfSection = html.match(/<section id="cash-flow"[\s\S]*?<table[\s\S]*?<\/table>/i)?.[0] || "";
  const cfHeaders = [...(cfSection.match(/<thead>([\s\S]*?)<\/thead>/i)?.[1] || "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) =>
    stripTags(m[1])
  );
  const cfBody = cfSection.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
  const cfRows = {};
  for (const tr of cfBody.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => stripTags(c[1]));
    if (cells.length > 1) {
      const label = cells[0].replace(/\s*\+\s*$/, "").trim().toLowerCase();
      cfRows[label] = cells.slice(1);
    }
  }
  const cfYears = cfHeaders.slice(1);
  const cfIndices = cfYears
    .map((y, idx) => (y && y.toUpperCase() !== "TTM" ? idx : -1))
    .filter((idx) => idx >= 0)
    .slice(-5);
  const cashFlowHistory = cfIndices.map((i) => ({
    year: cfYears[i],
    cfo: parseNum(cfRows["cash from operating activity"]?.[i]),
    cfi: parseNum(cfRows["cash from investing activity"]?.[i]),
    cff: parseNum(cfRows["cash from financing activity"]?.[i]),
    netCf: parseNum(cfRows["net cash flow"]?.[i]),
  }));
  const cfoCr = lastVal(cfRows["cash from operating activity"]);
  const cfiCr = lastVal(cfRows["cash from investing activity"]);
  const fcfCr = cfoCr !== 0 ? Math.round(cfoCr + (cfiCr < 0 ? cfiCr : 0)) : 0;

  // Extract public industry peer link from #peers
  const peersSec = html.match(/<section id="peers"[\s\S]*?<\/section>/i)?.[0] || "";
  const marketLinks = [...peersSec.matchAll(/href="(\/market\/[^"]+)"/gi)].map((m) => m[1]);
  const industryUrl = marketLinks.length ? `https://www.screener.in${marketLinks[marketLinks.length - 1]}` : "";

  return {
    companyName,
    ratios,
    about,
    pros,
    cons,
    history,
    shareholding,
    growth,
    filings,
    isSme,
    bs: { borrowings, totalEquity, totalAssets, debtToEquity, roaPct, interestCoverage, latestEbitda },
    cf: { cfoCr, fcfCr },
    balanceSheetHistory,
    cashFlowHistory,
    industryUrl,
  };
}

async function handleSearch(q) {
  const ck = `search:${q.toLowerCase()}`;
  const cached = getCache(ck);
  if (cached) return cached;

  const [yahooRes, screenerRes] = await Promise.allSettled([
    fetchJson(`https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=20&newsCount=0`),
    fetchJson(`https://www.screener.in/api/company/search/?q=${encodeURIComponent(q)}`),
  ]);

  const map = new Map();

  if (yahooRes.status === "fulfilled" && Array.isArray(yahooRes.value?.quotes)) {
    for (const qt of yahooRes.value.quotes) {
      const sym = qt.symbol || "";
      if (!sym.endsWith(".NS") && !sym.endsWith(".BO")) continue;
      if (qt.quoteType !== "EQUITY") continue;
      const base = sym.replace(/\.(NS|BO)$/, "");
      if (!map.has(base)) {
        map.set(base, {
          symbol: base,
          yahooSymbol: sym,
          name: qt.longname || qt.shortname || base,
          exchange: sym.endsWith(".NS") ? "NSE" : "BSE",
          sector: qt.sector || qt.industry || "Indian Equity",
        });
      }
    }
  }

  if (screenerRes.status === "fulfilled" && Array.isArray(screenerRes.value)) {
    for (const item of screenerRes.value) {
      const m = (item.url || "").match(/\/company\/([^/]+)\//);
      if (!m) continue;
      const base = m[1].toUpperCase();
      if (!map.has(base)) {
        const isNumericBse = /^\d+$/.test(base);
        map.set(base, {
          symbol: base,
          yahooSymbol: isNumericBse ? `${base}.BO` : `${base}.NS`,
          name: item.name || base,
          exchange: isNumericBse ? "BSE" : "NSE",
          sector: "Indian Equity",
        });
      }
    }
  }

  const results = Array.from(map.values())
    .sort((a, b) => {
      const ql = q.toLowerCase();
      const aExact = a.symbol.toLowerCase() === ql ? 0 : 1;
      const bExact = b.symbol.toLowerCase() === ql ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      const aPref = a.symbol.toLowerCase().startsWith(ql) ? 0 : 1;
      const bPref = b.symbol.toLowerCase().startsWith(ql) ? 0 : 1;
      return aPref - bPref;
    })
    .slice(0, 20);
  const payload = { results };
  setCache(ck, payload, 120000);
  return payload;
}

async function handleStock(symbolRaw, yahooSymParam) {
  const base = symbolRaw.toUpperCase().replace(/\.(NS|BO)$/, "");
  const ck = `stock:${base}:${yahooSymParam || ""}`;
  const cached = getCache(ck);
  if (cached) return cached;

  const tryYahoo = async (sym) => {
    const data = await fetchJson(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1y&interval=1mo`
    );
    const res = data?.chart?.result?.[0];
    if (!res?.meta) throw new Error("No Yahoo meta");
    return res;
  };

  let yahoo = null;
  const candidates = yahooSymParam ? [yahooSymParam, `${base}.NS`, `${base}.BO`] : [`${base}.NS`, `${base}.BO`];
  for (const sym of [...new Set(candidates)]) {
    try {
      yahoo = await tryYahoo(sym);
      break;
    } catch {
      // try next
    }
  }

  let screenerHtml = "";
  let sc = null;
  for (const url of [
    `https://www.screener.in/company/${encodeURIComponent(base)}/consolidated/`,
    `https://www.screener.in/company/${encodeURIComponent(base)}/`,
  ]) {
    try {
      const h = await fetchText(url);
      if (h.includes("top-ratios")) {
        const parsed = parseScreenerHtml(h);
        if (parseNum(parsed.ratios["Market Cap"]) > 0 || parseNum(parsed.ratios["Current Price"]) > 0) {
          screenerHtml = h;
          sc = parsed;
          break;
        }
        if (!sc) {
          screenerHtml = h;
          sc = parsed;
        }
      }
    } catch {
      // fallback
    }
  }

  let news = [];
  try {
    const searchName = sc?.companyName || base;
    const rssXml = await fetchText(
      `https://news.google.com/rss/search?q=${encodeURIComponent(searchName + " stock NSE OR BSE")}&hl=en-IN&gl=IN&ceid=IN:en`
    );
    for (const item of rssXml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
      const block = item[1];
      const rawTitle = stripTags(block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "");
      const link = stripTags(block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || "");
      const pubDate = stripTags(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || "");
      const source = stripTags(block.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] || "Google News");
      if (!rawTitle) continue;
      const cleanTitle = rawTitle.replace(/\s*-\s*[^-]+$/, "").trim();
      const ts = pubDate ? new Date(pubDate).getTime() || 0 : 0;
      news.push({
        title: cleanTitle || rawTitle,
        category: "Google News",
        source,
        date: ts
          ? new Date(ts).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
          : "Recent",
        ts,
        link,
      });
      if (news.length >= 15) break;
    }
    news.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    news.splice(8);
  } catch {
    // ignore news error
  }

  if (!yahoo && !screenerHtml) {
    throw new Error("Stock not found on NSE/BSE");
  }

  const meta = yahoo?.meta || {};
  const price =
    meta.regularMarketPrice ||
    parseNum(sc?.ratios["Current Price"]) ||
    0;
  const prevClose = meta.chartPreviousClose || meta.previousClose || price;
  const dayChangePct =
    typeof meta.regularMarketChangePercent === "number"
      ? meta.regularMarketChangePercent
      : prevClose
      ? ((price - prevClose) / prevClose) * 100
      : 0;

  const mcapCr = parseNum(sc?.ratios["Market Cap"]);
  const pe = parseNum(sc?.ratios["Stock P/E"]);
  const bookVal = parseNum(sc?.ratios["Book Value"]);
  const pb = bookVal > 0 && price > 0 ? Number((price / bookVal).toFixed(2)) : 0;
  const rocePct = parseNum(sc?.ratios["ROCE"]);
  const roePct = parseNum(sc?.ratios["ROE"]);
  const divYield = parseNum(sc?.ratios["Dividend Yield"]);

  // Compute objective Fundamental Rating (0-100)
  let score = 55;
  if (rocePct >= 25) score += 16;
  else if (rocePct >= 18) score += 11;
  else if (rocePct >= 12) score += 6;
  else if (rocePct > 0 && rocePct < 8) score -= 8;

  if (roePct >= 20) score += 8;
  else if (roePct >= 14) score += 5;

  if ((sc?.growth.salesCagr3Y || 0) >= 15) score += 8;
  if ((sc?.growth.patCagr3Y || 0) >= 18) score += 8;
  if (pe > 0 && pe <= 35) score += 6;
  else if (pe > 75) score -= 5;
  if ((sc?.shareholding.promoters || 0) >= 45) score += 4;
  score = Math.max(30, Math.min(96, Math.round(score)));

  const grade = score >= 85 ? "A+" : score >= 75 ? "A" : score >= 65 ? "B+" : "B";
  const label = score >= 85 ? "Fortress" : score >= 75 ? "Strong" : score >= 65 ? "Moderate" : "Watch";

  // Fetch live Peer Comparison from Screener public industry page
  let peers = [];
  if (sc?.industryUrl) {
    try {
      const pHtml = await fetchText(sc.industryUrl);
      const pBody = pHtml.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
      const headerRow = pHtml.match(/<table[\s\S]*?(<tr[\s\S]*?<\/tr>)/i)?.[1] || "";
      const pHeaders = [...headerRow.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) =>
        stripTags(m[1]).toLowerCase()
      );
      const colIdx = (kw) => pHeaders.findIndex((h) => h.includes(kw));
      const iCmp = colIdx("cmp");
      const iPe = colIdx("p/e");
      const iMcap = colIdx("mar cap");
      const iRoce = colIdx("roce");

      for (const tr of pBody.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/gi)) {
        const symMatch = tr[1].match(/href="\/company\/([^/]+)\//i);
        if (!symMatch) continue;
        const pSym = symMatch[1].toUpperCase();
        if (pSym === base) continue;
        const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => stripTags(c[1]));
        if (cells.length < 4) continue;
        peers.push({
          symbol: pSym,
          name: cells[1] || pSym,
          cmp: iCmp >= 0 ? parseNum(cells[iCmp]) : 0,
          pe: iPe >= 0 ? parseNum(cells[iPe]) : 0,
          mcapCr: iMcap >= 0 ? parseNum(cells[iMcap]) : 0,
          rocePct: iRoce >= 0 ? parseNum(cells[iRoce]) : 0,
        });
        if (peers.length >= 5) break;
      }
    } catch {
      // ignore peers error
    }
  }

  const evEbitda =
    mcapCr > 0 && sc?.bs?.latestEbitda > 0
      ? Number(((mcapCr + (sc.bs.borrowings || 0)) / sc.bs.latestEbitda).toFixed(1))
      : 0;
  const growthForPeg = sc?.growth.patCagr3Y || sc?.growth.patYoy || 0;
  const peg = pe > 0 && growthForPeg > 0 ? Number((pe / growthForPeg).toFixed(2)) : 0;

  const payload = {
    symbol: base,
    name: meta.longName || meta.shortName || sc?.companyName || base,
    sector: sc?.isSme ? "NSE Emerge (SME)" : meta.exchangeName === "BSE" ? "BSE Listed" : "NSE Listed",
    board: sc?.isSme ? "NSE Emerge (SME)" : meta.exchangeName === "BSE" ? "BSE Mainboard" : "NSE Mainboard",
    price,
    dayChangePct,
    mcapCr,
    highLow: sc?.ratios["High / Low"] || `${meta.fiftyTwoWeekHigh || "—"} / ${meta.fiftyTwoWeekLow || "—"}`,
    ratingScore: score,
    ratingGrade: grade,
    ratingLabel: label,
    sourceAttribution: "Live: NSE/BSE via Yahoo Finance & Screener.in",
    businessOverview: sc?.about || `${meta.longName || base} is a listed Indian company traded on ${meta.fullExchangeName || "NSE/BSE"}.`,
    pros: sc?.pros || [],
    cons: sc?.cons || [],
    ratios: {
      pe,
      pb,
      evEbitda,
      peg,
      rocePct,
      roePct,
      roaPct: sc?.bs?.roaPct || 0,
      debtToEquity: sc?.bs?.debtToEquity ?? 0,
      interestCoverage: sc?.bs?.interestCoverage || 0,
      cfoCr: sc?.cf?.cfoCr || 0,
      fcfCr: sc?.cf?.fcfCr || 0,
      dividendYieldPct: divYield,
      faceValue: parseNum(sc?.ratios["Face Value"]),
      bookValue: bookVal,
    },
    growth: sc?.growth || { salesCagr3Y: 0, patCagr3Y: 0, salesCagr5Y: 0, patCagr5Y: 0, salesYoy: 0, patYoy: 0 },
    shareholding: sc?.shareholding || { promoters: 0, fii: 0, dii: 0, public: 0 },
    history: sc?.history || [],
    balanceSheetHistory: sc?.balanceSheetHistory || [],
    cashFlowHistory: sc?.cashFlowHistory || [],
    peers,
    filings: sc?.filings || [],
    news,
    aiAnalysis: {
      summary: `Based on live reported data, ${base} scores ${score}/100 (${label}) with ${rocePct || "—"}% ROCE, ${roePct || "—"}% ROE, and a ${pe || "—"}× P/E multiple.`,
      pillars: [
        {
          label: "Capital Efficiency",
          score: rocePct >= 25 ? 9.2 : rocePct >= 15 ? 7.6 : 5.5,
          note: `Reported ROCE is ${rocePct || "N/A"}% and ROE is ${roePct || "N/A"}%.`,
        },
        {
          label: "Growth Momentum",
          score: (sc?.growth.salesCagr3Y || 0) >= 15 ? 8.5 : 6.5,
          note: `3Y Sales CAGR: ${sc?.growth.salesCagr3Y || "N/A"}% · 3Y Profit CAGR: ${sc?.growth.patCagr3Y || "N/A"}%.`,
        },
        {
          label: "Ownership Alignment",
          score: (sc?.shareholding.promoters || 0) >= 45 ? 8.6 : 7.0,
          note: `Promoter stake: ${sc?.shareholding.promoters || "N/A"}% · DII+FII: ${((sc?.shareholding.fii || 0) + (sc?.shareholding.dii || 0)).toFixed(1)}%.`,
        },
        {
          label: "Valuation Comfort",
          score: pe > 0 && pe <= 30 ? 8.2 : pe <= 50 ? 6.8 : 5.0,
          note: `Trading at ${pe || "N/A"}× P/E and ${pb || "N/A"}× P/B.`,
        },
      ],
      bullCase: sc?.pros?.length ? sc.pros.slice(0, 3) : ["Live fundamental profile loaded from Screener.in & NSE/BSE."],
      bearCase: sc?.cons?.length ? sc.cons.slice(0, 3) : ["Monitor quarterly margins, working capital, and valuation multiples."],
    },
  };

  if (price > 0) {
    setCache(ck, payload, 300000);
  }
  return payload;
}


function readReqBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => resolve(data));
  });
}
const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);

    if (isMarketLabPath(u.pathname)) {
      proxyToMarketLab(req, res, u);
      return;
    }

    if (u.pathname.startsWith("/api/stoxnews/")) {
      const snRes = await handleStoxNewsApi(u, req, readReqBody);
      if (snRes) {
        res.writeHead(snRes.status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
        res.end(JSON.stringify(snRes.body));
        return;
      }
    }
    if (u.pathname === "/api/stoxdna/search") {
      const q = (u.searchParams.get("q") || "").trim();
      if (!q) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ results: [] }));
        return;
      }
      const data = await handleSearch(q);
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify(data));
      return;
    }

    if (u.pathname === "/api/stoxdna/stock") {
      const sym = (u.searchParams.get("symbol") || "").trim();
      const ySym = (u.searchParams.get("yahooSymbol") || "").trim();
      if (!sym) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Missing symbol" }));
        return;
      }
      const data = await handleStock(sym, ySym);
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify(data));
      return;
    }

    // Serve static files from /srv/site
    let reqPath = decodeURIComponent(u.pathname);
    let filePath = path.join(SITE_DIR, reqPath);
    if (!filePath.startsWith(SITE_DIR)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      filePath = path.join(SITE_DIR, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: String(err?.message || err) }));
  }
});

startMarketLab();
startStoxNewsScheduler();
server.listen(PORT, "0.0.0.0", () => {
  console.log(`StoxOne server listening on ${PORT}`);
});
