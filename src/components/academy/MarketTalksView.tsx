"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dna,
  Globe,
  Landmark,
  MessageSquareQuote,
  Newspaper,
  Search,
  ShieldAlert,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  IPO_LIST,
  IpoItem,
  MARKET_TALKS,
  MarketTalkArticle,
  TalkLanguage,
} from "@/lib/academy/market-talks";

const TRACKER_PAGE_SIZE = 8;

const UI_TEXT: Record<
  TalkLanguage,
  {
    articlesHeading: string;
    clickToRead: string;
    allDates: string;
    filterByDate: string;
    shortArticle: string;
    keyCatalyst: string;
    relatedNews: string;
    expertTalks: string;
    todaysChange: string;
    sincePublished: string;
    publishedOn: string;
    priceAtPublish: string;
    noArticlesMatch: string;
  }
> = {
  en: {
    articlesHeading: "StoxTalks Articles (Date-wise)",
    clickToRead: "Click any headline to read the full briefing",
    allDates: "All Dates",
    filterByDate: "Filter by date",
    shortArticle: "Short Article & Fundamental Takeaway",
    keyCatalyst: "Key Catalyst",
    relatedNews: "Related News",
    expertTalks: "Expert Talks",
    todaysChange: "Today's Change",
    sincePublished: "Since Published",
    publishedOn: "Published",
    priceAtPublish: "Price at Publish",
    noArticlesMatch: "No StoxTalks articles match the selected filters.",
  },
  hi: {
    articlesHeading: "StoxTalks लेख (दिनांक के अनुसार)",
    clickToRead: "पूरा विश्लेषण पढ़ने के लिए किसी भी शीर्षक पर क्लिक करें",
    allDates: "सभी तिथियां",
    filterByDate: "दिनांक चुनें",
    shortArticle: "संक्षिप्त लेख और फंडामेंटल निष्कर्ष",
    keyCatalyst: "मुख्य उत्प्रेरक (Catalyst)",
    relatedNews: "संबंधित समाचार",
    expertTalks: "विशेषज्ञ राय",
    todaysChange: "आज का बदलाव",
    sincePublished: "प्रकाशन के बाद से",
    publishedOn: "प्रकाशित",
    priceAtPublish: "प्रकाशन मूल्य",
    noArticlesMatch: "चयनित फ़िल्टर के लिए कोई लेख उपलब्ध नहीं है।",
  },
  gu: {
    articlesHeading: "StoxTalks લેખો (તારીખ મુજબ)",
    clickToRead: "સંપૂર્ણ વિશ્લેષણ વાંચવા માટે કોઈપણ હેડલાઇન પર ક્લિક કરો",
    allDates: "બધી તારીખો",
    filterByDate: "તારીખ પસંદ કરો",
    shortArticle: "ટૂંકો લેખ અને ફંડામેન્ટલ સારાંશ",
    keyCatalyst: "મુખ્ય પરિબળ (Catalyst)",
    relatedNews: "સંબંધિત સમાચાર",
    expertTalks: "નિષ્ણાતોનો મત",
    todaysChange: "આજનો ફેરફાર",
    sincePublished: "પ્રકાશનથી અત્યાર સુધી",
    publishedOn: "પ્રકાશિત",
    priceAtPublish: "પ્રકાશન ભાવ",
    noArticlesMatch: "પસંદ કરેલા ફિલ્ટર માટે કોઈ લેખ ઉપલબ્ધ નથી.",
  },
  mr: {
    articlesHeading: "StoxTalks लेख (दिनांकानुसार)",
    clickToRead: "संपूर्ण विश्लेषण वाचण्यासाठी कोणत्याही मथळ्यावर क्लिक करा",
    allDates: "सर्व तारखा",
    filterByDate: "तारीख निवडा",
    shortArticle: "संक्षिप्त लेख आणि फंडामेंटल निष्कर्ष",
    keyCatalyst: "मुख्य उत्प्रेरक (Catalyst)",
    relatedNews: "संबंधित बातम्या",
    expertTalks: "तज्ञांचे मत",
    todaysChange: "आजचा बदल",
    sincePublished: "प्रकाशन तारखेपासून",
    publishedOn: "प्रकाशित",
    priceAtPublish: "प्रकाशन किंमत",
    noArticlesMatch: "निवडलेल्या फिल्टरसाठी कोणतेही लेख उपलब्ध नाहीत.",
  },
  ta: {
    articlesHeading: "StoxTalks கட்டுரைகள் (தேதி வாரியாக)",
    clickToRead: "முழு விவரத்தையும் படிக்க எந்த தலைப்பையும் கிளிக் செய்யவும்",
    allDates: "அனைத்து தேதிகள்",
    filterByDate: "தேதியைத் தேர்ந்தெடுக்கவும்",
    shortArticle: "சுருக்கமான கட்டுரை & அடிப்படை சாரம்சம்",
    keyCatalyst: "முக்கிய காரணி (Catalyst)",
    relatedNews: "தொடர்புடைய செய்திகள்",
    expertTalks: "நிபுணர் கருத்துக்கள்",
    todaysChange: "இன்றைய மாற்றம்",
    sincePublished: "வெளியிட்டதிலிருந்து",
    publishedOn: "வெளியீடு",
    priceAtPublish: "வெளியீட்டு விலை",
    noArticlesMatch: "தேர்ந்தெடுத்த வடிப்பானுக்கு கட்டுரைகள் எதுவும் இல்லை.",
  },
  bn: {
    articlesHeading: "StoxTalks নিবন্ধ (তারিখ অনুযায়ী)",
    clickToRead: "সম্পূর্ণ বিশ্লেষণ পড়তে যেকোনো শিরোনামে ক্লিক করুন",
    allDates: "সকল তারিখ",
    filterByDate: "তারিখ নির্বাচন করুন",
    shortArticle: "সংক্ষিপ্ত নিবন্ধ ও ফান্ডামেন্টাল সারাংশ",
    keyCatalyst: "মূল অনুঘটক (Catalyst)",
    relatedNews: "সম্পর্কিত খবর",
    expertTalks: "বিশেষজ্ঞ মতামत",
    todaysChange: "আজকের পরিবর্তন",
    sincePublished: "প্রকাশের পর থেকে",
    publishedOn: "প্রকাশিত",
    priceAtPublish: "প্রকাশের মূল্য",
    noArticlesMatch: "নির্বাচিত ফিল্টারের জন্য কোনো নিবন্ধ পাওয়া যায়নি।",
  },
  te: {
    articlesHeading: "StoxTalks వ్యాసాలు (తేదీ వారీగా)",
    clickToRead: "పూర్తి విశ్లేషణ చదవడానికి ఏదైనా శీర్షికపై క్లిక్ చేయండి",
    allDates: "అన్ని తేదీలు",
    filterByDate: "తేదీని ఎంచుకోండి",
    shortArticle: "సంక్షిప్త వ్యాసం & ఫండమెంటల్ సారాంశం",
    keyCatalyst: "ప్రధాన కారకం (Catalyst)",
    relatedNews: "సంబంధిత వార్తలు",
    expertTalks: "నిపుణుల అభిప్రాయం",
    todaysChange: "నేటి మార్పు",
    sincePublished: "ప్రచురించినప్పటి నుండి",
    publishedOn: "ప్రచురణ",
    priceAtPublish: "ప్రచురణ ధర",
    noArticlesMatch: "ఎంచుకున్న ఫిల్టర్లకు వ్యాసాలు ఏవీ లేవు.",
  },
};

function getLocalizedArticle(article: MarketTalkArticle, lang: TalkLanguage) {
  if (lang === "en") {
    return {
      title: article.title,
      summary: article.summary,
      articleParagraphs: article.articleParagraphs,
      keyCatalyst: article.keyCatalyst,
    };
  }
  return article.translations[lang];
}

interface Props {
  onBack: () => void;
  onOpenStoxDna: () => void;
  onOpenGlossary: () => void;
}

function daysBetween(isoDate: string): number {
  const pub = new Date(isoDate + "T00:00:00");
  const now = new Date();
  const diff = Math.floor((now.getTime() - pub.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

function formatDateShort(isoDate: string): string {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function computePerf(a: MarketTalkArticle) {
  const diff = a.currentPrice - a.publishedPrice;
  const pct = (diff / a.publishedPrice) * 100;
  const days = daysBetween(a.publishedDate);
  return { diff, pct, days };
}

export function MarketTalksView({ onBack, onOpenStoxDna, onOpenGlossary }: Props) {
  const [activeTab, setActiveTab] = useState<"talks" | "ipo">("talks");
  const [selectedSymbol, setSelectedSymbol] = useState<string>("ALL");
  const [selectedDate, setSelectedDate] = useState<string>("ALL");
  const [talkLang, setTalkLang] = useState<TalkLanguage>("en");
  const [trackerQuery, setTrackerQuery] = useState<string>("");
  const [trackerStatus, setTrackerStatus] = useState<"all" | "gainers" | "losers">("all");
  const [trackerSort, setTrackerSort] = useState<"newest" | "best" | "worst" | "day">("newest");
  const [trackerPage, setTrackerPage] = useState<number>(1);
  const [openArticleIds, setOpenArticleIds] = useState<Record<string, boolean>>({});
  const [ipoFilter, setIpoFilter] = useState<"all" | "upcoming" | "recent">("all");
  const [openIpoIds, setOpenIpoIds] = useState<Record<string, boolean>>({});

  const t = UI_TEXT[talkLang];

  const sortedArticles = useMemo(
    () =>
      [...MARKET_TALKS].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)),
    []
  );

  const dateBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of sortedArticles) {
      counts.set(a.publishedDate, (counts.get(a.publishedDate) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([date, count]) => ({ date, count }));
  }, [sortedArticles]);

  const stats = useMemo(() => {
    const perfs = sortedArticles.map(computePerf);
    const gainers = perfs.filter((p) => p.pct >= 0).length;
    const avgPct = perfs.reduce((acc, p) => acc + p.pct, 0) / perfs.length;
    return { gainers, total: sortedArticles.length, avgPct };
  }, [sortedArticles]);

  const filteredTrackerStocks = useMemo(() => {
    const q = trackerQuery.trim().toLowerCase();
    const list = sortedArticles.filter((item) => {
      const { pct } = computePerf(item);
      if (trackerStatus === "gainers" && pct < 0) return false;
      if (trackerStatus === "losers" && pct >= 0) return false;
      if (!q) return true;
      return (
        item.symbol.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (trackerSort === "best") return computePerf(b).pct - computePerf(a).pct;
      if (trackerSort === "worst") return computePerf(a).pct - computePerf(b).pct;
      if (trackerSort === "day") return b.dayChangePct - a.dayChangePct;
      return b.publishedDate.localeCompare(a.publishedDate);
    });
  }, [sortedArticles, trackerQuery, trackerStatus, trackerSort]);

  const totalTrackerPages = Math.max(1, Math.ceil(filteredTrackerStocks.length / TRACKER_PAGE_SIZE));
  const safeTrackerPage = Math.min(trackerPage, totalTrackerPages);
  const paginatedTrackerStocks = useMemo(() => {
    const start = (safeTrackerPage - 1) * TRACKER_PAGE_SIZE;
    return filteredTrackerStocks.slice(start, start + TRACKER_PAGE_SIZE);
  }, [filteredTrackerStocks, safeTrackerPage]);

  const visibleArticles = useMemo(() => {
    return sortedArticles.filter((a) => {
      if (selectedSymbol !== "ALL" && a.symbol !== selectedSymbol) return false;
      if (selectedDate !== "ALL" && a.publishedDate !== selectedDate) return false;
      return true;
    });
  }, [selectedSymbol, selectedDate, sortedArticles]);

  const toggleArticle = (id: string) => {
    setOpenArticleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleIpo = (id: string) => {
    setOpenIpoIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sortedIpos = useMemo(() => {
    const list = [...IPO_LIST].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
    if (ipoFilter === "all") return list;
    return list.filter((i) => i.status === ipoFilter);
  }, [ipoFilter]);

  const recentIpos = useMemo(() => IPO_LIST.filter((i) => i.status === "recent"), []);
  const upcomingCount = useMemo(
    () => IPO_LIST.filter((i) => i.status === "upcoming").length,
    []
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Page Title & Tab Switcher */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
            <Sparkles className="size-3.5" />
            Research Desk · StoxTalks &amp; IPOs
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            {activeTab === "talks"
              ? "StoxTalks & Tracked Stock Performance"
              : "IPO Hub: Upcoming & Recent Past IPO Analysis"}
          </h1>
          <p className="max-w-2xl text-sm text-[var(--fg-secondary)]">
            {activeTab === "talks"
              ? "Read concise stock briefings with related news and expert commentary — and track how every featured stock has performed since the day the article was published."
              : "Deep-dive company backgrounds, Fresh Issue vs OFS breakdowns, valuation checks, and post-listing performance for Upcoming and Recent Indian IPOs."}
          </p>
        </div>

        {/* Main Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("talks")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              activeTab === "talks"
                ? "bg-[var(--brand)] text-white shadow-xs"
                : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
            }`}
          >
            <Newspaper className="size-3.5" />
            StoxTalks &amp; Tracker ({MARKET_TALKS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ipo")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              activeTab === "ipo"
                ? "bg-[var(--brand)] text-white shadow-xs"
                : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
            }`}
          >
            <Landmark className="size-3.5" />
            IPO Hub · Upcoming ({upcomingCount}) &amp; Recent ({recentIpos.length})
          </button>
        </div>
      </section>

      {activeTab === "talks" ? (
        <>

      {/* Tracked Stocks Performance Section */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="size-5 text-[var(--brand)]" />
            <div>
              <h2 className="text-base font-bold text-[var(--fg)]">
                All Article-Tracked Stocks
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Transparent performance ledger measured from each article&apos;s publish date
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--surface-2)] px-3 py-1 font-semibold text-[var(--fg)]">
              Tracked: <span className="num">{stats.total}</span>
            </span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-800">
              Positive: <span className="num">{stats.gainers}/{stats.total}</span>
            </span>
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 font-semibold text-[var(--brand)]">
              Avg Since Publish:{" "}
              <span className="num">
                {stats.avgPct >= 0 ? "+" : ""}
                {stats.avgPct.toFixed(1)}%
              </span>
            </span>
          </div>
        </div>

        {/* Scalable Tracker Controls: Search + Status Pills + Sort (handles 100+ monthly stocks) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
            <input
              type="text"
              value={trackerQuery}
              onChange={(e) => {
                setTrackerQuery(e.target.value);
                setTrackerPage(1);
              }}
              placeholder="Search tracked symbol, company, or sector..."
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] py-1.5 pr-3 pl-8 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--brand)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-0.5 text-xs">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "gainers", label: "Gainers" },
                  { id: "losers", label: "Losers" },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setTrackerStatus(pill.id);
                    setTrackerPage(1);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    trackerStatus === pill.id
                      ? "bg-[var(--brand)] text-white"
                      : "text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <select
              value={trackerSort}
              onChange={(e) => {
                setTrackerSort(e.target.value as "newest" | "best" | "worst" | "day");
                setTrackerPage(1);
              }}
              aria-label="Sort tracked stocks"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg)] focus:border-[var(--brand)] focus:outline-none"
            >
              <option value="newest">Sort: Latest Published</option>
              <option value="best">Sort: Highest Return</option>
              <option value="worst">Sort: Lowest Return</option>
              <option value="day">Sort: Today&apos;s Change</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                <th className="py-2 pr-3 text-left font-semibold uppercase tracking-wider">Stock</th>
                <th className="px-2 py-2 text-left font-semibold uppercase tracking-wider">Article Published</th>
                <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Publish Price</th>
                <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Current Price</th>
                <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Day Change</th>
                <th className="pl-2 py-2 text-right font-semibold uppercase tracking-wider">Since Published</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTrackerStocks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-[var(--fg-muted)]">
                    No tracked stocks match your search/filter.
                  </td>
                </tr>
              ) : (
                paginatedTrackerStocks.map((item) => {
                  const { diff, pct, days } = computePerf(item);
                  const isUp = pct >= 0;
                  const isDayUp = item.dayChange >= 0;
                  const isSelected = selectedSymbol === item.symbol;
                  return (
                    <tr
                      key={item.id}
                      onClick={() =>
                        setSelectedSymbol((cur) => (cur === item.symbol ? "ALL" : item.symbol))
                      }
                      className={`cursor-pointer border-b border-[var(--border)] transition-colors last:border-0 hover:bg-[var(--surface-2)] ${
                        isSelected ? "bg-[var(--brand-soft)]" : ""
                      }`}
                    >
                      <td className="py-2.5 pr-3 text-left">
                        <div className="flex items-center gap-1.5 font-bold text-[var(--fg)]">
                          <span>{item.symbol}</span>
                          <ArrowUpRight className="size-3 text-[var(--fg-muted)]" />
                        </div>
                        <div className="text-[11px] text-[var(--fg-muted)]">{item.sector}</div>
                      </td>
                      <td className="px-2 py-2.5 text-left text-[var(--fg-secondary)]">
                        <div>{formatDateShort(item.publishedDate)}</div>
                        <div className="text-[11px] text-[var(--fg-muted)]">{days}d ago</div>
                      </td>
                      <td className="px-2 py-2.5 text-right text-[var(--fg-secondary)]">
                        ₹{item.publishedPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-2 py-2.5 text-right font-semibold text-[var(--fg)]">
                        ₹{item.currentPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        className={`px-2 py-2.5 text-right font-semibold ${
                          isDayUp ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {isDayUp ? "+" : ""}
                        {item.dayChangePct.toFixed(2)}%
                      </td>
                      <td className="pl-2 py-2.5 text-right">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                            isUp
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {isUp ? "+" : ""}
                          {pct.toFixed(2)}% ({isUp ? "+" : ""}₹{diff.toFixed(1)})
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
          <span>
            Showing{" "}
            <strong className="num text-[var(--fg)]">
              {filteredTrackerStocks.length === 0
                ? 0
                : (safeTrackerPage - 1) * TRACKER_PAGE_SIZE + 1}
              –
              {Math.min(
                safeTrackerPage * TRACKER_PAGE_SIZE,
                filteredTrackerStocks.length
              )}
            </strong>{" "}
            of <strong className="num text-[var(--fg)]">{filteredTrackerStocks.length}</strong>{" "}
            tracked stocks
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safeTrackerPage <= 1}
              onClick={() => setTrackerPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-3.5" />
              Prev
            </button>
            <span className="num px-2 text-xs font-semibold text-[var(--fg)]">
              Page {safeTrackerPage} / {totalTrackerPages}
            </span>
            <button
              type="button"
              disabled={safeTrackerPage >= totalTrackerPages}
              onClick={() => setTrackerPage((p) => Math.min(totalTrackerPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>

        {selectedSymbol !== "ALL" && (
          <div className="flex items-center justify-between rounded-lg bg-[var(--brand-soft)] px-3 py-2 text-xs text-[var(--fg)]">
            <span>
              Filtering articles for <strong>{selectedSymbol}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedSymbol("ALL")}
              className="font-semibold text-[var(--brand)] hover:underline"
            >
              Show all stocks
            </button>
          </div>
        )}
      </section>

      {/* StoxTalks Articles Accordion (Date-wise, newest first, with Date Filter & Multilingual) */}
      <section className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[var(--fg)]">{t.articlesHeading}</h2>
            <span className="text-xs text-[var(--fg-muted)]">{t.clickToRead}</span>
          </div>

          {/* Language Dropdown */}
          <div className="flex items-center gap-2">
            <Globe className="size-4 text-[var(--brand)]" />
            <select
              value={talkLang}
              onChange={(e) => setTalkLang(e.target.value as TalkLanguage)}
              aria-label="Select article language"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] focus:border-[var(--brand)] focus:outline-none"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>
        </div>

        {/* Datepicker Filter Bar (scales cleanly for any number of dates) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-muted)]">
              <Calendar className="size-3.5 text-[var(--brand)]" />
              {t.filterByDate}:
            </span>
            <input
              type="date"
              value={selectedDate === "ALL" ? "" : selectedDate}
              onChange={(e) => setSelectedDate(e.target.value || "ALL")}
              aria-label="Pick article publish date"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] focus:border-[var(--brand)] focus:outline-none"
            />
            {selectedDate !== "ALL" && (
              <button
                type="button"
                onClick={() => setSelectedDate("ALL")}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand-soft)]"
              >
                {t.allDates} ({sortedArticles.length})
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--fg-muted)]">
            <span>
              {selectedDate === "ALL"
                ? `${sortedArticles.length} articles across ${dateBuckets.length} dates`
                : `${visibleArticles.length} ${visibleArticles.length === 1 ? "article" : "articles"} on ${formatDateShort(selectedDate)}`}
            </span>
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--fg-muted)]">
            {t.noArticlesMatch}
          </div>
        ) : (
          visibleArticles.map((article) => {
            const { diff, pct, days } = computePerf(article);
            const isUp = pct >= 0;
            const isDayUp = article.dayChange >= 0;
            const isOpen = !!openArticleIds[article.id];
            const loc = getLocalizedArticle(article, talkLang);

            return (
              <article
                key={article.id}
                className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] transition-all"
              >
                {/* Accordion Header: Highlighted Date + Article Heading Only */}
                <button
                  type="button"
                  onClick={() => toggleArticle(article.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-2)]"
                >
                  <div className="flex flex-1 flex-wrap items-center gap-3">
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-[var(--brand-soft)] px-2.5 py-1 text-xs font-bold text-[var(--brand)]">
                      <Calendar className="size-3.5" />
                      {formatDateShort(article.publishedDate)}
                    </span>
                    <span className="rounded-md bg-[var(--surface-3)] px-2 py-0.5 text-xs font-bold text-[var(--fg)]">
                      {article.symbol}
                    </span>
                    <h3 className="text-sm font-bold text-[var(--fg)] sm:text-base">
                      {loc.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span
                      className={`num rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isUp ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {isUp ? "+" : ""}
                      {pct.toFixed(1)}%
                    </span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[var(--fg-muted)] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Body in Exact Order:
                    1. Article Heading & Summary
                    2. Stock Card (Symbol + Day & Since-Published Performance)
                    3. Short Article & Fundamental Takeaway
                    4. Related News | Expert Talks */}
                {isOpen && (
                  <div className="flex flex-col gap-5 border-t border-[var(--border)] p-5 sm:p-6">
                    {/* 1. Article Heading */}
                    <div>
                      <h2 className="text-lg font-bold text-[var(--fg)] sm:text-xl">
                        {loc.title}
                      </h2>
                      <p className="mt-1 text-sm text-[var(--fg-secondary)]">{loc.summary}</p>
                    </div>

                    {/* 2. Stock Card + Day & Since-Published Performance Card */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-[var(--brand)] px-2.5 py-1 text-xs font-bold text-white">
                            {article.symbol}
                          </span>
                          <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--fg-muted)]">
                            {article.exchange} · {article.sector}
                          </span>
                        </div>
                        <div>
                          <div className="text-base font-bold text-[var(--fg)]">
                            {article.company}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--fg-muted)]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="size-3.5" />
                              {t.publishedOn} {formatDateShort(article.publishedDate)}
                            </span>
                            <span className="num">
                              {t.priceAtPublish}:{" "}
                              <strong className="text-[var(--fg)]">
                                ₹{article.publishedPrice.toLocaleString("en-IN")}
                              </strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                        <div className="flex flex-col justify-between border-r border-[var(--border)] pr-3">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                            {t.todaysChange}
                          </span>
                          <div className="mt-1">
                            <div className="num text-base font-bold text-[var(--fg)]">
                              ₹{article.currentPrice.toLocaleString("en-IN")}
                            </div>
                            <div
                              className={`num mt-0.5 inline-flex items-center gap-1 text-xs font-bold ${
                                isDayUp ? "text-emerald-600" : "text-rose-600"
                              }`}
                            >
                              {isDayUp ? (
                                <TrendingUp className="size-3.5" />
                              ) : (
                                <TrendingDown className="size-3.5" />
                              )}
                              {isDayUp ? "+" : ""}₹{article.dayChange.toFixed(1)} ({isDayUp ? "+" : ""}
                              {article.dayChangePct.toFixed(2)}%)
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between pl-1">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                            {t.sincePublished} ({days}d)
                          </span>
                          <div className="mt-1">
                            <div
                              className={`num text-xl font-bold ${
                                isUp ? "text-emerald-600" : "text-rose-600"
                              }`}
                            >
                              {isUp ? "+" : ""}
                              {pct.toFixed(2)}%
                            </div>
                            <div
                              className={`num text-xs font-semibold ${
                                isUp ? "text-emerald-700" : "text-rose-700"
                              }`}
                            >
                              {isUp ? "+" : ""}₹{diff.toFixed(2)} / share
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. Short Article & Fundamental Takeaway */}
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                      <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                        {t.shortArticle}
                      </div>
                      <div className="flex flex-col gap-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {loc.articleParagraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
                        {t.keyCatalyst}: {loc.keyCatalyst}
                      </div>
                    </div>

                    {/* 4. Related News | Expert Talks */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                          <Newspaper className="size-4 text-[var(--brand)]" />
                          {t.relatedNews}
                        </div>
                        <ul className="flex flex-col gap-2.5">
                          {article.news.map((n, i) => (
                            <li
                              key={i}
                              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3"
                            >
                              <div className="text-xs font-semibold text-[var(--fg)]">{n.headline}</div>
                              <div className="mt-1 text-[11px] text-[var(--fg-muted)]">
                                {n.source} · {n.date}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                          <MessageSquareQuote className="size-4 text-[var(--brand)]" />
                          {t.expertTalks}
                        </div>
                        <div className="flex flex-col gap-2.5">
                          {article.experts.map((ex, i) => (
                            <div
                              key={i}
                              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div>
                                  <div className="text-xs font-bold text-[var(--fg)]">{ex.expert}</div>
                                  <div className="text-[11px] text-[var(--fg-muted)]">{ex.role}</div>
                                </div>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                    ex.stance === "Bullish"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : ex.stance === "Accumulate"
                                      ? "bg-sky-100 text-sky-800"
                                      : "bg-amber-100 text-amber-800"
                                  }`}
                                >
                                  {ex.stance}
                                </span>
                              </div>
                              <p className="mt-2 text-xs italic leading-relaxed text-[var(--fg-secondary)]">
                                &ldquo;{ex.quote}&rdquo;
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
        </>
      ) : (
        /* ================= IPO HUB SECTION ================= */
        <div className="flex flex-col gap-6">
          {/* Recent Past IPOs Performance Tracker */}
          <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="size-5 text-[var(--brand)]" />
                <div>
                  <h2 className="text-base font-bold text-[var(--fg)]">
                    Recent Past IPOs Performance Tracker
                  </h2>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Issue price vs Listing day pop vs Current market price
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "upcoming", "recent"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setIpoFilter(f)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      ipoFilter === f
                        ? "bg-[var(--brand)] text-white"
                        : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {f === "all" ? "All IPOs" : f === "upcoming" ? "Upcoming Only" : "Recent Past Only"}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-[var(--fg-muted)]">
                    <th className="py-2 pr-3 text-left font-semibold uppercase tracking-wider">Company</th>
                    <th className="px-2 py-2 text-left font-semibold uppercase tracking-wider">Listed</th>
                    <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Issue Price</th>
                    <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Listing Gain</th>
                    <th className="px-2 py-2 text-right font-semibold uppercase tracking-wider">Current Price</th>
                    <th className="pl-2 py-2 text-right font-semibold uppercase tracking-wider">Total Return</th>
                  </tr>
                </thead>
                <tbody>
                  {recentIpos.map((ipo: IpoItem) => {
                    const issue = ipo.issuePrice ?? 0;
                    const list = ipo.listingPrice ?? 0;
                    const cur = ipo.currentPrice ?? 0;
                    const listPct = issue ? ((list - issue) / issue) * 100 : 0;
                    const totalPct = issue ? ((cur - issue) / issue) * 100 : 0;
                    return (
                      <tr key={ipo.id} className="border-b border-[var(--border)] last:border-0">
                        <td className="py-2.5 pr-3 text-left">
                          <div className="font-bold text-[var(--fg)]">{ipo.company}</div>
                          <div className="text-[11px] text-[var(--fg-muted)]">{ipo.sector}</div>
                        </td>
                        <td className="px-2 py-2.5 text-left text-[var(--fg-secondary)]">
                          {ipo.dateLabel.replace("Listed ", "")}
                        </td>
                        <td className="px-2 py-2.5 text-right text-[var(--fg-secondary)]">₹{issue}</td>
                        <td className="px-2 py-2.5 text-right font-semibold text-emerald-600">
                          ₹{list} (+{listPct.toFixed(1)}%)
                        </td>
                        <td className="px-2 py-2.5 text-right font-semibold text-[var(--fg)]">
                          ₹{cur.toLocaleString("en-IN")}
                        </td>
                        <td className="pl-2 py-2.5 text-right">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 font-bold ${
                              totalPct >= 0
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {totalPct >= 0 ? "+" : ""}
                            {totalPct.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* IPO Analysis Accordion (Date-wise) */}
          <section className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--fg)]">
                Upcoming &amp; Recent IPO Analysis (Click to Expand)
              </h2>
              <span className="text-xs text-[var(--fg-muted)]">{sortedIpos.length} IPOs</span>
            </div>

            {sortedIpos.map((ipo) => {
              const isOpen = !!openIpoIds[ipo.id];
              const isUpcoming = ipo.status === "upcoming";
              const totalPct =
                !isUpcoming && ipo.issuePrice && ipo.currentPrice
                  ? ((ipo.currentPrice - ipo.issuePrice) / ipo.issuePrice) * 100
                  : null;

              return (
                <article
                  key={ipo.id}
                  className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]"
                >
                  {/* Collapsed Header */}
                  <button
                    type="button"
                    onClick={() => toggleIpo(ipo.id)}
                    className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-2)]"
                  >
                    <div className="flex flex-1 flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                          isUpcoming
                            ? "border-amber-500/40 bg-amber-50 text-amber-800"
                            : "border-emerald-500/30 bg-[var(--brand-soft)] text-[var(--brand)]"
                        }`}
                      >
                        {isUpcoming ? <Clock className="size-3.5" /> : <Calendar className="size-3.5" />}
                        {ipo.dateLabel}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          isUpcoming
                            ? "bg-amber-100 text-amber-900"
                            : "bg-slate-200 text-slate-800"
                        }`}
                      >
                        {isUpcoming ? "Upcoming IPO" : "Recent IPO"}
                      </span>
                      <h3 className="text-sm font-bold text-[var(--fg)] sm:text-base">
                        {ipo.company}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="num rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--fg)]">
                        {ipo.priceBand}
                      </span>
                      {totalPct !== null && (
                        <span
                          className={`num rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            totalPct >= 0
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {totalPct >= 0 ? "+" : ""}
                          {totalPct.toFixed(1)}%
                        </span>
                      )}
                      <ChevronDown
                        className={`size-4 shrink-0 text-[var(--fg-muted)] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded IPO Article */}
                  {isOpen && (
                    <div className="flex flex-col gap-5 border-t border-[var(--border)] p-5 sm:p-6">
                      {/* 1. Header & Verdict */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-semibold text-[var(--brand)]">
                            {ipo.board} IPO · {ipo.sector}
                          </div>
                          <h2 className="mt-0.5 text-lg font-bold text-[var(--fg)] sm:text-xl">
                            {ipo.company}
                          </h2>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            ipo.verdict.includes("Subscribe")
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          Verdict: {ipo.verdict}
                        </span>
                      </div>

                      {/* 2. Important IPO Details Grid */}
                      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:grid-cols-4">
                        <div>
                          <div className="text-[11px] text-[var(--fg-muted)]">Price Band</div>
                          <div className="num mt-0.5 text-sm font-bold text-[var(--fg)]">{ipo.priceBand}</div>
                        </div>
                        <div>
                          <div className="text-[11px] text-[var(--fg-muted)]">Issue Size</div>
                          <div className="num mt-0.5 text-sm font-bold text-[var(--fg)]">
                            ₹{ipo.issueSizeCr.toLocaleString("en-IN")} Cr
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] text-[var(--fg-muted)]">Fresh vs OFS</div>
                          <div className="num mt-0.5 text-sm font-bold text-[var(--fg)]">
                            <span className="text-emerald-600">{ipo.freshIssuePct}%</span> /{" "}
                            <span className="text-amber-600">{ipo.ofsPct}% OFS</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] text-[var(--fg-muted)]">Lot / Min Invest</div>
                          <div className="num mt-0.5 text-sm font-bold text-[var(--fg)]">
                            {ipo.lotSize} sh ({ipo.minInvestment})
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] text-[var(--fg-muted)]">Valuation</div>
                          <div className="num mt-0.5 text-xs font-semibold text-[var(--fg)]">{ipo.peMultiple}</div>
                        </div>
                        <div className="col-span-2 sm:col-span-3">
                          <div className="text-[11px] text-[var(--fg-muted)]">Objects of the Issue</div>
                          <div className="mt-0.5 text-xs font-medium text-[var(--fg-secondary)]">
                            {ipo.objectsOfIssue}
                          </div>
                        </div>
                      </div>

                      {/* 3. Company Background */}
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                          <Building2 className="size-4" />
                          Company Background &amp; Business Model
                        </div>
                        <div className="flex flex-col gap-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {ipo.companyBackground.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      </div>

                      {/* 4. Strengths | Risks */}
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                            <CheckCircle2 className="size-4" />
                            Key Strengths
                          </div>
                          <ul className="flex flex-col gap-2 text-xs text-[var(--fg-secondary)]">
                            {ipo.strengths.map((s, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700">
                            <ShieldAlert className="size-4" />
                            Key Risks
                          </div>
                          <ul className="flex flex-col gap-2 text-xs text-[var(--fg-secondary)]">
                            {ipo.risks.map((r, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-rose-600" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                        Analyst Takeaway: {ipo.analystNote}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        </div>
      )}
    </div>
  );
}
