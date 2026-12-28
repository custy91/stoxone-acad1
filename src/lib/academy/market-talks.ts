export interface MarketTalkNews {
  headline: string;
  source: string;
  date: string;
}

export interface ExpertTalk {
  expert: string;
  role: string;
  quote: string;
  stance: "Bullish" | "Neutral" | "Accumulate";
}

export type TalkLanguage = "en" | "hi" | "gu" | "mr" | "ta" | "bn" | "te";

export interface ArticleTranslation {
  title: string;
  summary: string;
  articleParagraphs: string[];
  keyCatalyst: string;
}

export interface MarketTalkArticle {
  id: string;
  symbol: string;
  company: string;
  sector: string;
  exchange: "NSE" | "BSE";
  publishedDate: string; // YYYY-MM-DD
  publishedPrice: number;
  currentPrice: number;
  dayChange: number;
  dayChangePct: number;
  title: string;
  summary: string;
  news: MarketTalkNews[];
  experts: ExpertTalk[];
  articleParagraphs: string[];
  keyCatalyst: string;
  translations: {
    hi: ArticleTranslation;
    gu: ArticleTranslation;
    mr: ArticleTranslation;
    ta: ArticleTranslation;
    bn: ArticleTranslation;
    te: ArticleTranslation;
  };
}

export const MARKET_TALKS: MarketTalkArticle[] = [
  {
    id: "mt-bel-defence",
    symbol: "BEL",
    company: "Bharat Electronics Ltd",
    sector: "Defence Electronics",
    exchange: "NSE",
    publishedDate: "2026-12-01",
    publishedPrice: 292.4,
    currentPrice: 324.8,
    dayChange: 6.4,
    dayChangePct: 2.01,
    title: "BEL Order Book Crosses ₹74,000 Cr as Radar & EW Deliveries Accelerate",
    summary: "Strong domestic defence indigenisation and zero-debt balance sheet keep execution visibility high for FY27–28.",
    news: [
      {
        headline: "BEL bags ₹2,450 Cr radar & electronic warfare contract from Ministry of Defence",
        source: "BSE Filing",
        date: "Dec 01, 2026",
      },
      {
        headline: "Q2 EBITDA margin expands 180 bps YoY on higher indigenous component mix",
        source: "Earnings Release",
        date: "Nov 28, 2026",
      },
    ],
    experts: [
      {
        expert: "Raghavendra Iyer",
        role: "Defence & Industrials Analyst",
        quote: "With a 3.2× book-to-bill ratio and 34% ROCE, BEL offers multi-year earnings visibility without balance-sheet leverage.",
        stance: "Accumulate",
      },
      {
        expert: "Meera Kulkarni",
        role: "PMS Fund Manager",
        quote: "Watch working-capital days on PSU execution, though margin trajectory remains structurally stronger than 5 years ago.",
        stance: "Bullish",
      },
    ],
    articleParagraphs: [
      "Bharat Electronics continues to anchor India's defence electronics ecosystem. Unlike cyclical EPC contractors, BEL carries zero debt on its balance sheet and converts over 95% of net profit into operating cash flow.",
      "The latest ₹2,450 Cr order inflow lifts total backlog past ₹74,000 Cr—giving investors nearly 3.2 years of revenue visibility. Higher indigenous sub-systems are steadily lifting operating margins toward 25%+.",
    ],
    keyCatalyst: "3.2× Order Book-to-Sales + Zero Debt + Margin Expansion.",
    translations: {
      hi: {
        title: "रडार और EW डिलीवरी तेज होने से BEL की ऑर्डर बुक ₹74,000 करोड़ के पार",
        summary: "मजबूत स्वदेशी रक्षा निर्माण और कर्ज-मुक्त बैलेंस शीट FY27–28 के लिए आय की स्पष्ट दृश्यता देते हैं।",
        articleParagraphs: [
          "भारत इलेक्ट्रॉनिक्स (BEL) भारत के रक्षा इलेक्ट्रॉनिक्स इकोसिस्टम की रीढ़ बना हुआ है। चक्रीय EPC कंपनियों के विपरीत, BEL पूरी तरह कर्ज-मुक्त है और अपने शुद्ध मुनाफे का 95% से अधिक ऑपरेटिंग कैश फ्लो में बदलता है।",
          "हालिया ₹2,450 करोड़ के ऑर्डर से कुल ऑर्डर बुक ₹74,000 करोड़ के पार पहुँच गई है, जिससे निवेशकों को लगभग 3.2 वर्षों की रेवेन्यू विजिबिलिटी मिलती है। स्वदेशी सब-सिस्टम बढ़ने से ऑपरेटिंग मार्जिन लगातार 25%+ की ओर बढ़ रहा है।",
        ],
        keyCatalyst: "3.2× ऑर्डर बुक-टू-सेल्स + शून्य कर्ज + मार्जिन विस्तार।",
      },
      gu: {
        title: "રડાર અને EW ડિલિવરી ઝડપી બનતાં BEL ની ઓર્ડર બુક ₹74,000 કરોડને પાર",
        summary: "મજબૂત સ્વદેશી સંરક્ષણ ઉત્પાદન અને દેવા-મુક્ત બેલેન્સ શીટ FY27–28 માટે આવકની સ્પષ્ટતા આપે છે.",
        articleParagraphs: [
          "ભારત ઇલેક્ટ્રોનિક્સ (BEL) ભારતના સંરક્ષણ ઇલેક્ટ્રોનિક્સ ક્ષેત્રમાં મુખ્ય આધારસ્તંભ છે. ચક્રીય EPC કંપનીઓથી વિપરીત, BEL પર કોઈ દેવું નથી અને તે પોતાના ચોખ્ખા નફાના 95% થી વધુ ભાગને ઓપરેટિંગ કેશ ફ્લોમાં રૂપાંતરિત કરે છે.",
          "તાજેતરના ₹2,450 કરોડના ઓર્ડરથી કુલ બેકલોગ ₹74,000 કરોડને પાર થઈ ગયો છે, જે આશરે 3.2 વર્ષની આવકની ખાતરી આપે છે. સ્વદેશી ઘટકોના વધારાથી ઓપરેટિંગ માર્જિન 25%+ તરફ આગળ વધી રહ્યું છે.",
        ],
        keyCatalyst: "3.2× ઓર્ડર બુક-ટુ-સેલ્સ + દેવા-મુક્ત + માર્જિન વિસ્તરણ.",
      },
      mr: {
        title: "रडार आणि EW वितरणाचा वेग वाढल्याने BEL ची ऑर्डर बुक ₹74,000 कोटींच्या पुढे",
        summary: "मजबूत स्वदेशी संरक्षण उत्पादन आणि कर्जमुक्त ताळेबंद FY27–28 साठी स्पष्ट उत्पन्न दृश्यमानता देतात.",
        articleParagraphs: [
          "भारत इलेक्ट्रॉनिक्स (BEL) भारताच्या संरक्षण इलेक्ट्रॉनिक्स परिसंस्थेचा मुख्य आधारस्तंभ आहे. BEL पूर्णपणे कर्जमुक्त असून निव्वळ नफ्याचा 95% पेक्षा जास्त भाग ऑपरेटिंग कॅश फ्लोमध्ये रूपांतरित करते.",
          "नुकत्याच मिळालेल्या ₹2,450 कोटींच्या ऑर्डरमुळे एकूण ऑर्डर बुक ₹74,000 कोटींच्या पुढे गेली असून सुमारे 3.2 वर्षांची महसूल दृश्यमानता मिळते.",
        ],
        keyCatalyst: "3.2× ऑर्डर बुक-टू-सेल्स + शून्य कर्ज + मार्जिन वाढ.",
      },
      ta: {
        title: "ரேடார் மற்றும் EW விநியோகம் வேகமெடுப்பதால் BEL ஆர்டர் புக் ₹74,000 கோடியைத் தாண்டியது",
        summary: "வலுவான உள்நாட்டு பாதுகாப்பு உற்பத்தி மற்றும் கடனற்ற நிதிநிலை FY27–28 வருவாய் தெளிவைத் தருகிறது.",
        articleParagraphs: [
          "பாரத் எலக்ட்ரானிக்ஸ் (BEL) இந்தியாவின் பாதுகாப்பு மின்னணுவியல் துறையில் முக்கிய பங்கு வகிக்கிறது. கடனற்ற நிறுவனமான BEL, நிகர லாபத்தில் 95% க்கும் மேல் செயல்பாட்டு பணப்புழக்கமாக மாற்றுகிறது.",
          "புதிய ₹2,450 கோடி ஆர்டர் மூலம் மொத்த ஆர்டர் புக் ₹74,000 கோடியைத் தாண்டியுள்ளது; இது சுமார் 3.2 ஆண்டுகளுக்கான வருவாய் பாதுகாப்பைத் தருகிறது.",
        ],
        keyCatalyst: "3.2× ஆர்டர் புக்-டு-சேல்ஸ் + கடனற்ற நிலை + மார்ஜின் விரிவாக்கம்.",
      },
      bn: {
        title: "রাডার ও EW সরবরাহ দ্রুত হওয়ায় BEL-এর অর্ডার বুক ₹74,000 কোটি ছাড়াল",
        summary: "শক্তিশালী দেশীয় প্রতিরক্ষা উৎপাদন এবং ঋণমুক্ত ব্যালেন্স শিট FY27–28-এর আয়ের স্পষ্টতা দেয়।",
        articleParagraphs: [
          "ভারত ইলেকট্রনিক্স (BEL) ভারতের প্রতিরক্ষা ইলেকট্রনিক্স ইকোসিস্টেমের অন্যতম স্তম্ভ। BEL সম্পূর্ণ ঋণমুক্ত এবং নিট মুনাফার 95%-এর বেশি অপারেটিং ক্যাশ ফ্লোতে রূপান্তর করে।",
          "সাম্প্রতিক ₹2,450 কোটির অর্ডারের ফলে মোট অর্ডার বুক ₹74,000 কোটি ছাড়িয়েছে, যা প্রায় 3.2 বছরের আয়ের নিশ্চয়তা দেয়।",
        ],
        keyCatalyst: "3.2× অর্ডার বুক-টু-সেলস + শূন্য ঋণ + মার্জিন বৃদ্ধি।",
      },
      te: {
        title: "రాడార్ & EW డెలివరీలు వేగవంతం కావడంతో BEL ఆర్డర్ బుక్ ₹74,000 కోట్లు దాటింది",
        summary: "బలమైన స్వదేశీ రక్షణ తయారీ మరియు రుణ రహిత బ్యాలెన్స్ షీట్ FY27–28 ఆదాయ స్పష్టతను అందిస్తాయి.",
        articleParagraphs: [
          "భారత్ ఎలక్ట్రానిక్స్ (BEL) భారత రక్షణ ఎలక్ట్రానిక్స్ రంగంలో కీలక సంస్థ. అప్పులు లేని BEL తన నికర లాభంలో 95% కంటే ఎక్కువ ఆపరేటింగ్ క్యాష్ ఫ్లోగా మారుస్తుంది.",
          "తాజా ₹2,450 కోట్ల ఆర్డర్‌తో మొత్తం ఆర్డర్ బుక్ ₹74,000 కోట్లు దాటి, దాదాపు 3.2 ఏళ్ల ఆదాయ భరోసా ఇస్తోంది.",
        ],
        keyCatalyst: "3.2× ఆర్డర్ బుక్-టు-సేల్స్ + సున్నా రుణం + మార్జిన్ విస్తరణ.",
      },
    },
  },
  {
    id: "mt-cdsl-markets",
    symbol: "CDSL",
    company: "Central Depository Services (India) Ltd",
    sector: "Capital Markets",
    exchange: "NSE",
    publishedDate: "2026-12-05",
    publishedPrice: 1580.0,
    currentPrice: 1692.5,
    dayChange: 24.5,
    dayChangePct: 1.47,
    title: "Demat Account Additions Hit Record High; CDSL Operating Leverage Shines",
    summary: "Asset-light duopoly economics turn rising retail participation directly into 58% operating margins.",
    news: [
      {
        headline: "Active demat accounts cross 14.2 crore milestone on CDSL platform",
        source: "NSE / CDSL Monthly Data",
        date: "Dec 05, 2026",
      },
      {
        headline: "Annuity issuer & e-voting revenues grow 28% YoY in H1 FY27",
        source: "Investor Presentation",
        date: "Dec 02, 2026",
      },
    ],
    experts: [
      {
        expert: "Ananya Deshmukh",
        role: "BFSI & Capital Markets Strategist",
        quote: "CDSL is a classic toll-booth business: incremental demat accounts require minimal capex, keeping ROCE near 38%.",
        stance: "Bullish",
      },
    ],
    articleParagraphs: [
      "Every new Indian equity investor needs a Demat account, and CDSL holds dominant market share in retail accounts. Because technology infrastructure costs are largely fixed, rising transaction and annual issuer fees drop straight to operating profit.",
      "While short-term market volumes fluctuate, the structural shift of Indian household savings into equities and mutual funds provides a long multi-decade runway.",
    ],
    keyCatalyst: "58% OPM Duopoly + Rising Annuity Issuer Income.",
    translations: {
      hi: {
        title: "डीमैट खातों की संख्या रिकॉर्ड स्तर पर; CDSL का ऑपरेटिंग लीवरेज चमका",
        summary: "एसेट-लाइट ड्योपॉली मॉडल के कारण बढ़ती रिटेल भागीदारी सीधे 58% ऑपरेटिंग मार्जिन में बदल रही है।",
        articleParagraphs: [
          "भारत में हर नए इक्विटी निवेशक को डीमैट खाते की आवश्यकता होती है, और रिटेल खातों में CDSL की हिस्सेदारी सबसे अधिक है। टेक्नोलॉजी लागत लगभग स्थिर होने के कारण, बढ़ते ट्रांजैक्शन और वार्षिक इश्यूअर शुल्क सीधे मुनाफे में जुड़ते हैं।",
          "भले ही शॉर्ट-टर्म मार्केट वॉल्यूम में उतार-चढ़ाव आए, लेकिन भारतीय परिवारों की बचत का इक्विटी और म्यूचुअल फंड की ओर झुकाव दशकों तक चलने वाला अवसर प्रदान करता है।",
        ],
        keyCatalyst: "58% OPM ड्योपॉली + बढ़ती एन्युटी इश्यूअर आय।",
      },
      gu: {
        title: "ડીમેટ ખાતાઓની સંખ્યા રેકોર્ડ સ્તરે; CDSL નો ઓપરેટિંગ લીવરેજ ચમક્યો",
        summary: "એસેટ-લાઇટ ડ્યુઓપોલી મોડલને કારણે વધતી રિટેલ ભાગીદારી સીધી 58% ઓપરેટિંગ માર્જિનમાં પરિણમે છે.",
        articleParagraphs: [
          "દરેક નવા ભારતીય ઇક્વિટી રોકાણકારને ડીમેટ ખાતાની જરૂર હોય છે, અને રિટેલ ખાતાઓમાં CDSL નો હિસ્સો સૌથી મોટો છે. ટેકનોલોજી ઇન્ફ્રાસ્ટ્રક્ચર ખર્ચ મોટે ભાગે સ્થિર હોવાથી વધતી ટ્રાન્ઝેક્શન આવક સીધી નફામાં ઉમેરાય છે.",
          "ટૂંકા ગાળાના બજાર વોલ્યુમમાં વધઘટ છતાં, ભારતીય પરિવારોની બચતનું ઇક્વિટી અને મ્યુચ્યુઅલ ફંડ તરફનું વલણ લાંબા ગાળાની વૃદ્ધિ પૂરી પાડે છે.",
        ],
        keyCatalyst: "58% OPM ડ્યુઓપોલી + વધતી એન્યુઇટી ઇશ્યૂઅર આવક.",
      },
      mr: {
        title: "डीमॅट खात्यांची संख्या विक्रमी पातळीवर; CDSL चा ऑपरेटिंग लिव्हरेज चमकला",
        summary: "अॅसेट-लाइट ड्युओपॉली मॉडेलमुळे वाढत्या रिटेल सहभागाचे थेट 58% ऑपरेटिंग मार्जिनमध्ये रूपांतर होते.",
        articleParagraphs: [
          "प्रत्येक नवीन भारतीय इक्विटी गुंतवणूकदाराला डीमॅट खात्याची आवश्यकता असते आणि रिटेल खात्यांमध्ये CDSL चा वाटा सर्वाधिक आहे. स्थिर तंत्रज्ञान खर्चामुळे वाढते व्यवहार शुल्क थेट नफ्यात जमा होते.",
          "अल्पकालीन बाजारातील चढउतार असले तरी, भारतीय कुटुंबांची इक्विटीकडे वळणारी बचत दीर्घकालीन वाढीची संधी देते.",
        ],
        keyCatalyst: "58% OPM ड्युओपॉली + वाढते अॅन्युइटी उत्पन्न.",
      },
      ta: {
        title: "டீமேட் கணக்குகள் சாதனை உச்சம்; CDSL செயல்பாட்டு லீவரேஜ் பிரகாசிக்கிறது",
        summary: "குறைந்த மூலதன டூயோபோலி மாடல் சில்லறை முதலீட்டாளர்களின் வளர்ச்சியை நேரடியாக 58% லாப வரம்பாக மாற்றுகிறது.",
        articleParagraphs: [
          "ஒவ்வொரு புதிய இந்திய பங்கு முதலீட்டாளருக்கும் டீமேட் கணக்கு அவசியம்; அதில் CDSL முன்னணி வகிக்கிறது. தொழில்நுட்ப செலவுகள் நிலையாக இருப்பதால் கூடுதல் வருவாய் நேரடியாக லாபமாகிறது.",
          "குறுகிய கால சந்தை ஏற்ற இறக்கங்கள் இருந்தாலும், இந்திய குடும்ப சேமிப்புகள் பங்குச்சந்தையை நோக்கி நகர்வது நீண்டகால வளர்ச்சியைத் தருகிறது.",
        ],
        keyCatalyst: "58% OPM டூயோபோலி + உயரும் வருடாந்திர இஷ்யூவர் வருவாய்.",
      },
      bn: {
        title: "ডিম্যাট অ্যাকাউন্ট রেকর্ড উচ্চতায়; CDSL-এর অপারেটিং লিভারেজ উজ্জ্বল",
        summary: "অ্যাসেট-লাইট ডুয়োপলি মডেলের ফলে খুচরা অংশগ্রহণ সরাসরি 58% অপারেটিং মার্জিনে পরিণত হচ্ছে।",
        articleParagraphs: [
          "প্রতিটি নতুন ভারতীয় ইক্যুইটি বিনিয়োগকারীর জন্য একটি ডিম্যাট অ্যাকাউন্ট প্রয়োজন, এবং খুচরা অ্যাকাউন্টে CDSL-এর আধিপত্য রয়েছে। প্রযুক্তি ব্যয় স্থির থাকায় বাড়তি লেনদেন আয় সরাসরি মুনাফায় যোগ হয়।",
          "স্বল্পমেয়াদী বাজার ওঠানামা সত্ত্বেও ভারতীয় পরিবারের সঞ্চয় ইক্যুইটিতে আসার দীর্ঘমেয়াদী প্রবণতা অব্যাহত রয়েছে।",
        ],
        keyCatalyst: "58% OPM ডুয়োপলি + ক্রমবর্ধমান অ্যানুইটি ইস্যুয়ার আয়।",
      },
      te: {
        title: "డీమ్యాట్ ఖాతాలు రికార్డు స్థాయికి; CDSL ఆపరేటింగ్ లివరేజ్ మెరుస్తోంది",
        summary: "అసెట్-లైట్ డ్యుయోపోలీ మోడల్ కారణంగా పెరుగుతున్న రిటైల్ భాగస్వామ్యం నేరుగా 58% ఆపరేటింగ్ మార్జిన్‌గా మారుతోంది.",
        articleParagraphs: [
          "ప్రతి కొత్త భారతీయ ఈక్విటీ ఇన్వెస్టర్‌కు డీమ్యాట్ ఖాతా అవసరం, మరియు రిటైల్ ఖాతాల్లో CDSL అగ్రస్థానంలో ఉంది. స్థిరమైన టెక్ ఖర్చుల వల్ల అదనపు ఆదాయం నేరుగా లాభంలోకి వస్తుంది.",
          "స్వల్పకాలిక మార్కెట్ హెచ్చుతగ్గులు ఉన్నప్పటికీ, భారతీయ కుటుంబ పొదుపు ఈక్విటీల వైపు మళ్లడం దీర్ఘకాలిక వృద్ధిని అందిస్తుంది.",
        ],
        keyCatalyst: "58% OPM డ్యుయోపోలీ + పెరుగుతున్న యాన్యుటీ ఇష్యూయర్ ఆదాయం.",
      },
    },
  },
  {
    id: "mt-kpittech-auto",
    symbol: "KPITTECH",
    company: "KPIT Technologies Ltd",
    sector: "Auto ER&D Software",
    exchange: "NSE",
    publishedDate: "2026-12-10",
    publishedPrice: 1495.0,
    currentPrice: 1442.0,
    dayChange: -18.5,
    dayChangePct: -1.27,
    title: "European Auto Slowdown Tests KPIT Near-Term Deal Closures",
    summary: "Long-term Software-Defined Vehicle (SDV) spend remains intact, though European OEMs are pacing Q3 ramp-ups.",
    news: [
      {
        headline: "European OEMs delay two SDV platform rollouts by one quarter amid EV demand reset",
        source: "Concall Update",
        date: "Dec 10, 2026",
      },
      {
        headline: "KPIT wins $180M multi-year autonomous middleware engagement in Japan",
        source: "Exchange Filing",
        date: "Dec 08, 2026",
      },
    ],
    experts: [
      {
        expert: "Vikramaditya Rao",
        role: "IT & ER&D Research Head",
        quote: "Near-term European softness explains the pullback, but SDV architecture remains non-negotiable for global automakers.",
        stance: "Neutral",
      },
    ],
    articleParagraphs: [
      "KPIT's sharp 5-year compounding came from automakers shifting budgets toward EVs and Software-Defined Vehicles. This month, European OEMs signalled slightly slower near-term decision cycles, cooling the stock from rich 55×+ P/E multiples.",
      "For fundamental researchers, this is a textbook case of watching quarterly TCV deal wins and utilisation before assuming permanent thesis deterioration.",
    ],
    keyCatalyst: "Watch European OEM Deal Ramp vs Rich Valuation.",
    translations: {
      hi: {
        title: "यूरोपीय ऑटो मंदी से KPIT के शॉर्ट-टर्म सौदों की गति पर असर",
        summary: "सॉफ्टवेयर-डिफाइन्ड व्हीकल (SDV) पर लॉन्ग-टर्म खर्च मजबूत है, लेकिन यूरोपीय OEM Q3 रैंप-अप धीमा कर रहे हैं।",
        articleParagraphs: [
          "KPIT की पिछले 5 वर्षों की तेज वृद्धि ऑटो कंपनियों द्वारा EV और सॉफ्टवेयर-डिफाइन्ड व्हीकल (SDV) की ओर बजट शिफ्ट करने से हुई। इस महीने यूरोपीय OEMs ने शॉर्ट-टर्म निर्णयों में थोड़ी सुस्ती दिखाई है, जिससे 55×+ P/E वाले शेयर में हल्का करेक्शन आया।",
          "फंडामेंटल रिसर्चर्स के लिए यह तिमाही TCV डील विन्स और यूटिलाइजेशन पर नजर रखने का एक बेहतरीन उदाहरण है।",
        ],
        keyCatalyst: "यूरोपीय OEM डील रैंप-अप बनाम उच्च मूल्यांकन पर नजर।",
      },
      gu: {
        title: "યુરોપિયન ઓટો મંદીથી KPIT ના ટૂંકા ગાળાના સોદાઓની ગતિની કસોટી",
        summary: "લાંબા ગાળાનો સોફ્ટવેર-ડિફાઇન્ડ વ્હીકલ (SDV) ખર્ચ મજબૂત છે, પરંતુ યુરોપિયન OEM Q3 અમલીકરણ ધીમું કરી રહ્યા છે.",
        articleParagraphs: [
          "KPIT ની 5 વર્ષની ઝડપી વૃદ્ધિ ઓટો ઉત્પાદકો દ્વારા EV અને SDV તરફ બજેટ ખસેડવાથી આવી હતી. આ મહિને યુરોપિયન OEMs એ ટૂંકા ગાળાના નિર્ણયો ધીમા પાડતાં 55×+ P/E ધરાવતા શેરમાં થોડો ઘટાડો જોવા મળ્યો.",
          "ફંડામેન્ટલ સંશોધકો માટે કાયમી નબળાઈ માની લેવાને બદલે ત્રિમાસિક TCV ડીલ વિન્સ પર નજર રાખવાનો આ ઉત્તમ દાખલો છે.",
        ],
        keyCatalyst: "યુરોપિયન OEM ડીલ ગતિ વિરુદ્ધ ઊંચું વેલ્યુએશન.",
      },
      mr: {
        title: "युरोपियन ऑटो मंदीमुळे KPIT च्या अल्पकालीन करारांच्या गतीची कसोटी",
        summary: "सॉफ्टवेअर-डिफाइन्ड व्हेईकल (SDV) खर्च दीर्घकाळासाठी मजबूत आहे, परंतु युरोपियन OEMs Q3 अंमलबजावणी मंदावत आहेत.",
        articleParagraphs: [
          "KPIT ची मागील 5 वर्षांची वेगवान वाढ ऑटो कंपन्यांनी EV आणि SDV कडे बजेट वळवल्यामुळे झाली. या महिन्यात युरोपियन OEMs नी निर्णय प्रक्रिया थोडी मंदावल्याने 55×+ P/E असलेल्या शेअरमध्ये घसरण झाली.",
          "फंडामेंटल संशोधकांनी कायमची घसरण मानण्याऐवजी तिमाही TCV डील विन्सवर लक्ष ठेवणे आवश्यक आहे.",
        ],
        keyCatalyst: "युरोपियन OEM डील वेग विरुद्ध उच्च मूल्यांकन.",
      },
      ta: {
        title: "ஐரோப்பிய ஆட்டோ மந்தநிலை KPIT-யின் குறுகிய கால ஒப்பந்த வேகத்தைச் சோதிக்கிறது",
        summary: "நீண்டகால SDV செலவுகள் வலுவாக இருந்தாலும், ஐரோப்பிய OEM நிறுவனங்கள் Q3 திட்டங்களை மெதுவாக்குகின்றன.",
        articleParagraphs: [
          "KPIT-யின் 5 ஆண்டு வளர்ச்சி EV மற்றும் Software-Defined Vehicle பட்ஜெட்டுகளால் உந்தப்பட்டது. ஐரோப்பிய OEM-களின் தற்காலிக மந்தநிலை 55×+ P/E பங்கில் சிறிய திருத்தத்தை ஏற்படுத்தியுள்ளது.",
          "அடிப்படை ஆய்வாளர்கள் காலாண்டு TCV ஒப்பந்த வெற்றிகளைக் கவனிப்பது முக்கியம்.",
        ],
        keyCatalyst: "ஐரோப்பிய OEM ஒப்பந்த வேகம் vs உயர்ந்த மதிப்பீடு.",
      },
      bn: {
        title: "ইউরোপীয় অটো মন্থরতা KPIT-এর স্বল্পমেয়াদী ডিল গতির পরীক্ষা নিচ্ছে",
        summary: "দীর্ঘমেয়াদী SDV ব্যয় অটুট থাকলেও ইউরোপীয় OEM-রা Q3 বাস্তবায়ন কিছুটা ধীর করছে।",
        articleParagraphs: [
          "গত 5 বছরে অটো নির্মাতারা EV ও SDV-তে বাজেট বাড়ানোয় KPIT দ্রুত বেড়েছে। সম্প্রতি ইউরোপীয় OEM-দের ধীর সিদ্ধান্তের ফলে 55×+ P/E-তে থাকা শেয়ারে কিছুটা সংশোধন এসেছে।",
          "মৌলিক বিশ্লেষকদের জন্য ত্রৈমাসিক TCV ডিল জয় পর্যবেক্ষণ করা গুরুত্বপূর্ণ।",
        ],
        keyCatalyst: "ইউরোপীয় OEM ডিল গতি বনাম উচ্চ মূল্যায়ন।",
      },
      te: {
        title: "యూరోపియన్ ఆటో మందగమనం KPIT స్వల్పకాలిక డీల్స్ వేగాన్ని పరీక్షిస్తోంది",
        summary: "దీర్ఘకాలిక SDV వ్యయం బలంగా ఉన్నా, యూరోపియన్ OEMలు Q3 అమలును నెమ్మదిస్తున్నాయి.",
        articleParagraphs: [
          "గత 5 ఏళ్లలో ఆటో కంపెనీలు EV మరియు SDV వైపు బడ్జెట్ మళ్లించడంతో KPIT వేగంగా వృద్ధి చెందింది. యూరోపియన్ OEMల తాత్కాలిక నెమ్మది 55×+ P/E స్టాక్‌లో స్వల్ప దిద్దుబాటుకు కారణమైంది.",
          "ఫండమెంటల్ పరిశోధకులు త్రైమాసిక TCV డీల్ విజయాలను గమనించాలి.",
        ],
        keyCatalyst: "యూరోపియన్ OEM డీల్ వేగం vs అధిక వాల్యుయేషన్.",
      },
    },
  },
  {
    id: "mt-trent-retail",
    symbol: "TRENT",
    company: "Trent Ltd",
    sector: "Apparel & Value Retail",
    exchange: "NSE",
    publishedDate: "2026-12-15",
    publishedPrice: 6420.0,
    currentPrice: 6785.0,
    dayChange: 92.0,
    dayChangePct: 1.37,
    title: "Zudio Store Economics Continue Outpacing Indian Apparel Peers",
    summary: "High inventory turns and private-label control drive industry-leading revenue per sq. ft.",
    news: [
      {
        headline: "Trent adds 38 net new Zudio stores in Q3 across Tier-2 and Tier-3 cities",
        source: "Business Update",
        date: "Dec 15, 2026",
      },
      {
        headline: "Same-store sales growth (SSSG) stays in strong double digits despite soft discretionary spend",
        source: "Channel Check",
        date: "Dec 12, 2026",
      },
    ],
    experts: [
      {
        expert: "Neha Sinha",
        role: "Consumer & Retail Analyst",
        quote: "Trent's 100% private-label model and fast fashion supply chain create superior capital turns compared to multi-brand retailers.",
        stance: "Accumulate",
      },
    ],
    articleParagraphs: [
      "While most Indian apparel retailers struggled with weak festive demand, Trent's value-fashion format Zudio kept expanding footfalls and store count aggressively across Tier-2 cities.",
      "Valuation remains demanding above 95× P/E, meaning investors must monitor Same-Store Sales Growth (SSSG) every quarter to ensure store additions aren't cannibalising existing outlets.",
    ],
    keyCatalyst: "Fast Inventory Turns + Tier-2 Zudio Rollout.",
    translations: {
      hi: {
        title: "ज़ूडियो (Zudio) स्टोर इकोनॉमिक्स भारतीय परिधान प्रतिस्पर्धियों से आगे",
        summary: "तेज इन्वेंटरी टर्न और प्राइवेट-लेबल नियंत्रण उद्योग में सर्वश्रेष्ठ प्रति वर्ग फुट रेवेन्यू दिलाते हैं।",
        articleParagraphs: [
          "जहां अधिकांश भारतीय अपैरल रिटेलर्स कमजोर फेस्टिव मांग से जूझ रहे थे, वहीं ट्रेंट के वैल्यू-फैशन फॉर्मेट ज़ूडियो ने टियर-2 शहरों में आक्रामक रूप से नए स्टोर और ग्राहक संख्या बढ़ाई।",
          "95× से अधिक P/E पर वैल्यूएशन महंगा बना हुआ है, इसलिए निवेशकों को हर तिमाही में सेम-स्टोर सेल्स ग्रोथ (SSSG) पर नजर रखनी चाहिए।",
        ],
        keyCatalyst: "तेज इन्वेंटरी टर्न + टियर-2 ज़ूडियो विस्तार।",
      },
      gu: {
        title: "ઝુડિયો (Zudio) સ્ટોર ઇકોનોમિક્સ ભારતીય એપેરલ હરીફો કરતાં સતત આગળ",
        summary: "ઝડપી ઇન્વેન્ટરી ટર્ન અને પ્રાઇવેટ-લેબલ નિયંત્રણ ઉદ્યોગમાં શ્રેષ્ઠ પ્રતિ ચોરસ ફૂટ આવક આપે છે.",
        articleParagraphs: [
          "મોટાભાગના ભારતીય એપેરલ રિટેલરો નબળી તહેવારની માંગ સામે ઝઝૂમી રહ્યા હતા ત્યારે ટ્રેન્ટના ઝુડિયો ફોર્મેટે ટિયર-2 શહેરોમાં સ્ટોર્સ અને ગ્રાહકોની સંખ્યા ઝડપથી વધારી.",
          "95× P/E ઉપર વેલ્યુએશન મોંઘું હોવાથી, રોકાણકારોએ દર ક્વાર્ટરમાં સેમ-સ્ટોર સેલ્સ ગ્રોથ (SSSG) પર નજર રાખવી જરૂરી છે.",
        ],
        keyCatalyst: "ઝડપી ઇન્વેન્ટરી ટર્ન + ટિયર-2 ઝુડિયો વિસ્તરણ.",
      },
      mr: {
        title: "झुडिओ (Zudio) स्टोअर इकॉनॉमिक्स भारतीय वस्त्रोद्योग प्रतिस्पर्ध्यांपेक्षा पुढे",
        summary: "वेगवान इन्व्हेंटरी टर्न आणि प्रायव्हेट-लेबल नियंत्रण उद्योगातील सर्वोत्तम प्रति चौरस फूट महसूल देतात.",
        articleParagraphs: [
          "इतर भारतीय अपॅरल रिटेलर्स सणासुदीच्या मंदावलेल्या मागणीशी झुंजत असताना ट्रेंटच्या झुडिओने टियर-2 शहरांमध्ये स्टोअर संख्या आणि ग्राहक वेगाने वाढवले.",
          "95× पेक्षा जास्त P/E मूल्यांकन महाग असल्याने गुंतवणूकदारांनी प्रत्येक तिमाहीत सेम-स्टोअर सेल्स ग्रोथ (SSSG) तपासणे गरजेचे आहे.",
        ],
        keyCatalyst: "वेगवान इन्व्हेंटरी टर्न + टियर-2 झुडिओ विस्तार.",
      },
      ta: {
        title: "ஜூடியோ (Zudio) கடை பொருளாதாரம் இந்திய ஆடை சில்லறை போட்டியாளர்களை முந்துகிறது",
        summary: "வேகமான சரக்கு சுழற்சி மற்றும் தனியார் பிராண்ட் கட்டுப்பாடு அதிக வருவாயைத் தருகின்றன.",
        articleParagraphs: [
          "பிற ஆடை விற்பனையாளர்கள் மந்தமான தேவையை எதிர்கொண்டபோது, ட்ரெண்டின் ஜூடியோ இரண்டாம் நிலை நகரங்களில் புதிய கடைகளையும் வாடிக்கையாளர்களையும் வேகமாக அதிகரித்தது.",
          "95× P/E மதிப்பீடு அதிகம் என்பதால் காலாண்டு தோறும் SSSG வளர்ச்சியைக் கண்காணிக்க வேண்டும்.",
        ],
        keyCatalyst: "வேகமான சரக்கு சுழற்சி + டயர்-2 ஜூடியோ விரிவாக்கம்.",
      },
      bn: {
        title: "জুডিও (Zudio) স্টোর ইকোনমিক্স ভারতীয় পোশাক প্রতিদ্বন্দ্বীদের চেয়ে এগিয়ে",
        summary: "দ্রুত ইনভেন্টরি টার্ন এবং প্রাইভেট-লেবেল নিয়ন্ত্রণ শিল্পে সেরা প্রতি বর্গফুট আয় এনে দিচ্ছে।",
        articleParagraphs: [
          "অন্যান্য পোশাক বিক্রেতারা দুর্বল চাহিদার মুখে পড়লেও ট্রেন্টের জুডিও টিয়ার-2 শহরগুলোতে দ্রুত নতুন স্টোর ও ক্রেতা বাড়িয়েছে।",
          "95×+ P/E-তে মূল্যায়ন ব্যয়বহুল হওয়ায় প্রতি ত্রৈমাসিকে SSSG বৃদ্ধি পর্যবেক্ষণ করা জরুরি।",
        ],
        keyCatalyst: "দ্রুত ইনভেন্টরি টার্ন + টিয়ার-2 জুডিও সম্প্রসারণ।",
      },
      te: {
        title: "జుడియో (Zudio) స్టోర్ ఎకనామిక్స్ భారతీయ దుస్తుల పోటీదారులను అధిగమిస్తోంది",
        summary: "వేగవంతమైన ఇన్వెంటరీ టర్న్స్ మరియు ప్రైవేట్-లేబుల్ నియంత్రణ పరిశ్రమలో అత్యుత్తమ ఆదాయాన్ని ఇస్తున్నాయి.",
        articleParagraphs: [
          "ఇతర అపెరల్ రిటైలర్లు బలహీనమైన డిమాండ్‌తో ఇబ్బంది పడుతుండగా, ట్రెంట్ యొక్క జుడియో టైర్-2 నగరాల్లో వేగంగా స్టోర్లను పెంచింది.",
          "95× కంటే ఎక్కువ P/E వాల్యుయేషన్ ఖరీదైనది కాబట్టి ప్రతి త్రైమాసికంలో SSSG వృద్ధిని గమనించాలి.",
        ],
        keyCatalyst: "వేగవంతమైన ఇన్వెంటరీ టర్న్స్ + టైర్-2 జుడియో విస్తరణ.",
      },
    },
  },
  {
    id: "mt-hal-aerospace",
    symbol: "HAL",
    company: "Hindustan Aeronautics Ltd",
    sector: "Aerospace & Defence",
    exchange: "NSE",
    publishedDate: "2026-12-20",
    publishedPrice: 4180.0,
    currentPrice: 4315.0,
    dayChange: 41.0,
    dayChangePct: 0.96,
    title: "HAL Engine Supply & LCA Tejas Mk1A Delivery Schedule Back in Focus",
    summary: "High-margin Repair & Overhaul (ROH) services cushion temporary aircraft delivery delays.",
    news: [
      {
        headline: "HAL receives fresh ₹13,500 Cr helicopter & avionics support order",
        source: "BSE Announcement",
        date: "Dec 20, 2026",
      },
      {
        headline: "ROH & spares division contributes 65%+ of recurring annual revenue",
        source: "Annual Report Analysis",
        date: "Dec 18, 2026",
      },
    ],
    experts: [
      {
        expert: "Siddharth Menon",
        role: "PSU & Capital Goods Analyst",
        quote: "Investors focus only on new fighter deliveries, forgetting HAL's high-ROCE Repair & Overhaul annuity business.",
        stance: "Bullish",
      },
    ],
    articleParagraphs: [
      "Hindustan Aeronautics holds a near-monopoly in Indian military aircraft manufacturing and maintenance. Even when external engine supply chains delay new aircraft handovers by a few months, HAL's Repair & Overhaul (ROH) business generates steady, high-margin cash flow.",
      "With 38% ROCE and a debt-free balance sheet, HAL remains a textbook example of a regulatory moat paired with strong cash conversion (CFO/PAT > 1.0×).",
    ],
    keyCatalyst: "Monopoly ROH Annuity + ₹13,500 Cr Fresh Order.",
    translations: {
      hi: {
        title: "HAL इंजन सप्लाई और LCA तेजस Mk1A डिलीवरी शेड्यूल फिर से फोकस में",
        summary: "उच्च-मार्जिन रिपेयर एंड ओवरहॉल (ROH) सेवाएं अस्थायी विमान डिलीवरी देरी को संतुलित करती हैं।",
        articleParagraphs: [
          "हिंदुस्तान एयरोनॉटिक्स (HAL) भारतीय सैन्य विमान निर्माण और रखरखाव में लगभग एकाधिकार रखती है। बाहरी इंजन सप्लाई चेन में थोड़ी देरी होने पर भी, HAL का रिपेयर एंड ओवरहॉल (ROH) व्यवसाय लगातार मजबूत नकदी प्रवाह उत्पन्न करता है।",
          "38% ROCE और कर्ज-मुक्त बैलेंस शीट के साथ, HAL मजबूत कैश कन्वर्जन (CFO/PAT > 1.0×) और रेगुलेटरी मोट का बेहतरीन उदाहरण है।",
        ],
        keyCatalyst: "मोनोपॉली ROH एन्युटी + ₹13,500 करोड़ का नया ऑर्डर।",
      },
      gu: {
        title: "HAL એન્જિન સપ્લાય અને LCA તેજસ Mk1A ડિલિવરી શેડ્યૂલ ફરી ફોકસમાં",
        summary: "ઊંચા માર્જિનવાળી રિપેર એન્ડ ઓવરહોલ (ROH) સેવાઓ વિમાન ડિલિવરીની અસ્થાયી વિલંબને સરભર કરે છે.",
        articleParagraphs: [
          "હિન્દુસ્તાન એરોનોટિક્સ (HAL) ભારતીય લશ્કરી વિમાન ઉત્પાદન અને જાળવણીમાં લગભગ એકાધિકાર ધરાવે છે. બાહ્ય એન્જિન સપ્લાય ચેઇનમાં થોડો વિલંબ થાય ત્યારે પણ HAL નો ROH વ્યવસાય સતત મજબૂત રોકડ પ્રવાહ પેદા કરે છે.",
          "38% ROCE અને દેવા-મુક્ત બેલેન્સ શીટ સાથે, HAL મજબૂત કેશ કન્વર્ઝન (CFO/PAT > 1.0×) ધરાવતી કંપનીનું ઉત્તમ ઉદાહરણ છે.",
        ],
        keyCatalyst: "મોનોપોલી ROH એન્યુઇટી + ₹13,500 કરોડનો નવો ઓર્ડર.",
      },
      mr: {
        title: "HAL इंजिन पुरवठा आणि LCA तेजस Mk1A वितरण वेळापत्रक पुन्हा चर्चेत",
        summary: "उच्च-मार्जिन रिपेअर अँड ओव्हरहॉल (ROH) सेवा तात्पुरत्या विमान वितरण विलंबाला संतुलित करतात.",
        articleParagraphs: [
          "हिंदुस्तान एरोनॉटिक्स (HAL) भारतीय लष्करी विमान निर्मिती आणि देखभालीत जवळपास मक्तेदारी राखून आहे. इंजिन पुरवठ्यात विलंब झाला तरी HAL चा ROH व्यवसाय सातत्याने मजबूत रोख प्रवाह निर्माण करतो.",
          "38% ROCE आणि कर्जमुक्त ताळेबंदामुळे HAL हे मजबूत कॅश कन्व्हर्जनचे उत्तम उदाहरण आहे.",
        ],
        keyCatalyst: "मक्तेदारी ROH अॅन्युइटी + ₹13,500 कोटींची नवीन ऑर्डर.",
      },
      ta: {
        title: "HAL எஞ்சின் விநியோகம் மற்றும் LCA தேஜஸ் Mk1A திட்டம் மீண்டும் கவனம் பெறுகிறது",
        summary: "அதிக லாபம் தரும் பழுது மற்றும் பராமரிப்பு (ROH) சேவைகள் தற்காலிக தாமதங்களை ஈடுசெய்கின்றன.",
        articleParagraphs: [
          "இந்துஸ்தான் ஏரோநாட்டிக்ஸ் (HAL) இந்திய ராணுவ விமான உற்பத்தி மற்றும் பராமரிப்பில் ஏகபோக நிலையைக் கொண்டுள்ளது. எஞ்சின் விநியோக தாமதங்கள் இருந்தாலும் ROH பிரிவு நிலையான பணப்புழக்கத்தைத் தருகிறது.",
          "38% ROCE மற்றும் கடனற்ற நிலை HAL-ஐ சிறந்த தரமான நிறுவனமாக மாற்றுகிறது.",
        ],
        keyCatalyst: "ஏகபோக ROH வருவாய் + ₹13,500 கோடி புதிய ஆர்டர்.",
      },
      bn: {
        title: "HAL ইঞ্জিন সরবরাহ ও LCA তেজস Mk1A ডেলিভারি সূচি আবার আলোচনায়",
        summary: "উচ্চ-মার্জিনের মেরামত ও ওভারহল (ROH) সেবা সাময়িক বিমান সরবরাহ বিলম্ব সামলে নেয়।",
        articleParagraphs: [
          "হিন্দুস্তান অ্যারোনটিক্স (HAL) ভারতীয় সামরিক বিমান তৈরি ও রক্ষণাবেক্ষণে প্রায় একচেটিয়া অবস্থানে রয়েছে। ইঞ্জিন সরবরাহে সাময়িক বিলম্ব হলেও ROH ব্যবসা নিয়মিত নগদ প্রবাহ দেয়।",
          "38% ROCE এবং ঋণমুক্ত ব্যালেন্স শিট HAL-কে শক্তিশালী নগদ রূপান্তরের উদাহরণ করে তুলেছে।",
        ],
        keyCatalyst: "একচেটিয়া ROH অ্যানুইটি + ₹13,500 কোটির নতুন অর্ডার।",
      },
      te: {
        title: "HAL ఇంజిన్ సరఫరా & LCA తేజస్ Mk1A డెలివరీ షెడ్యూల్ మళ్లీ ఫోకస్‌లో",
        summary: "అధిక-మార్జిన్ రిపేర్ & ఓవర్‌హాల్ (ROH) సేవలు తాత్కాలిక విమాన డెలివరీ ఆలస్యాన్ని భర్తీ చేస్తాయి.",
        articleParagraphs: [
          "హిందుస్థాన్ ఏరోనాటిక్స్ (HAL) భారత సైనిక విమాన తయారీ మరియు నిర్వహణలో గుత్తాధిపత్యం కలిగి ఉంది. ఇంజిన్ సరఫరాలో ఆలస్యం ఉన్నా ROH విభాగం స్థిరమైన నగదు ప్రవాహాన్ని అందిస్తుంది.",
          "38% ROCE మరియు రుణ రహిత బ్యాలెన్స్ షీట్ HAL బలాన్ని చూపుతాయి.",
        ],
        keyCatalyst: "మోనోపలీ ROH యాన్యుటీ + ₹13,500 కోట్ల కొత్త ఆర్డర్.",
      },
    },
  },
  {
    id: "mt-persistent-it",
    symbol: "PERSISTENT",
    company: "Persistent Systems Ltd",
    sector: "Digital Engineering & AI",
    exchange: "NSE",
    publishedDate: "2026-12-20",
    publishedPrice: 5820.0,
    currentPrice: 6140.0,
    dayChange: 84.5,
    dayChangePct: 1.4,
    title: "Persistent Systems Hits 17th Consecutive Quarter of Sequential Growth",
    summary: "Healthcare & BFSI platform engineering wins keep revenue growth well ahead of Tier-1 IT peers.",
    news: [
      {
        headline: "Persistent signs $520M TCV bookings in Q3 led by US healthcare modernisation",
        source: "NSE Filing",
        date: "Dec 20, 2026",
      },
      {
        headline: "AI-led contract productivity lifts offshore mix by 140 bps YoY",
        source: "Earnings Transcript",
        date: "Dec 19, 2026",
      },
    ],
    experts: [
      {
        expert: "Karanveer Malhotra",
        role: "Mid-Cap IT Analyst",
        quote: "Consistent execution and IP-led accelerators justify why Persistent trades at a premium to legacy IT services.",
        stance: "Accumulate",
      },
    ],
    articleParagraphs: [
      "While Tier-1 Indian IT companies reported muted single-digit growth, Persistent Systems continues to compound above 18% YoY on the back of product engineering and cloud-native modernisation.",
      "Its ROE exceeds 26% with negligible debt, making it a strong GARP (Growth at a Reasonable Price) candidate on market pullbacks.",
    ],
    keyCatalyst: "17th Straight QoQ Growth + $520M TCV Bookings.",
    translations: {
      hi: {
        title: "Persistent Systems ने लगातार 17वीं तिमाही में क्रमिक वृद्धि दर्ज की",
        summary: "हेल्थकेयर और BFSI प्लेटफॉर्म इंजीनियरिंग सौदों से रेवेन्यू ग्रोथ बड़े IT प्रतिस्पर्धियों से काफी आगे है।",
        articleParagraphs: [
          "जहां बड़ी भारतीय IT कंपनियां धीमी ग्रोथ से जूझ रही हैं, वहीं Persistent Systems प्रोडक्ट इंजीनियरिंग और क्लाउड मॉडर्नाइजेशन के दम पर 18%+ सालाना वृद्धि दर्ज कर रही है।",
          "लगभग शून्य कर्ज और 26%+ ROE के साथ यह गिरावट पर खरीदने योग्य एक मजबूत GARP कंपनी है।",
        ],
        keyCatalyst: "लगातार 17वीं तिमाही ग्रोथ + $520M TCV बुकिंग्स।",
      },
      gu: {
        title: "Persistent Systems એ સતત 17મા ક્વાર્ટરમાં ક્રમિક વૃદ્ધિ નોંધાવી",
        summary: "હેલ્થકેર અને BFSI પ્લેટફોર્મ એન્જિનિયરિંગ સોદાઓને કારણે આવક વૃદ્ધિ મોટી IT કંપનીઓ કરતાં આગળ છે.",
        articleParagraphs: [
          "મોટી IT કંપનીઓ ધીમી વૃદ્ધિ નોંધાવી રહી છે ત્યારે Persistent Systems પ્રોડક્ટ એન્જિનિયરિંગ અને ક્લાઉડ આધુનિકીકરણના સહારે 18%+ વાર્ષિક વૃદ્ધિ જાળવી રાખે છે.",
          "26%+ ROE અને નહિવત દેવા સાથે બજારના ઘટાડામાં અભ્યાસ કરવા માટે આ શ્રેષ્ઠ GARP શેર છે.",
        ],
        keyCatalyst: "સતત 17મા ક્વાર્ટરની વૃદ્ધિ + $520M TCV બુકિંગ.",
      },
      mr: {
        title: "Persistent Systems ने सलग 17 व्या तिमाहीत क्रमवार वाढ नोंदवली",
        summary: "हेल्थकेअर आणि BFSI प्लॅटफॉर्म अभियांत्रिकी करारांमुळे महसूल वाढ मोठ्या IT कंपन्यांपेक्षा पुढे आहे.",
        articleParagraphs: [
          "मोठ्या भारतीय IT कंपन्या संथ वाढीशी झुंजत असताना Persistent Systems प्रॉडक्ट इंजिनिअरिंग आणि क्लाउड आधुनिकीकरणाच्या जोरावर 18%+ वार्षिक वाढ साधत आहे.",
          "26%+ ROE आणि नगण्य कर्जामुळे बाजारातील घसरणीवर अभ्यास करण्यासाठी हा मजबूत GARP पर्याय आहे.",
        ],
        keyCatalyst: "सलग 17 वी तिमाही वाढ + $520M TCV बुकिंग.",
      },
      ta: {
        title: "Persistent Systems தொடர்ந்து 17-வது காலாண்டிலும் வளர்ச்சிப் பாதையில்",
        summary: "ஹெல்த்கேர் மற்றும் BFSI தள பொறியியல் ஒப்பந்தங்கள் பெரிய IT நிறுவனங்களை விட முன்னிலை தருகின்றன.",
        articleParagraphs: [
          "முன்னணி IT நிறுவனங்கள் மந்தமான வளர்ச்சியைக் காட்டினாலும், Persistent Systems கிளவுட் மற்றும் தயாரிப்பு பொறியியல் மூலம் 18%+ ஆண்டு வளர்ச்சியைத் தக்கவைத்துள்ளது.",
          "26%+ ROE மற்றும் மிகக் குறைந்த கடன் இதனை சிறந்த GARP தேர்வாக மாற்றுகிறது.",
        ],
        keyCatalyst: "தொடர்ந்து 17-வது காலாண்டு வளர்ச்சி + $520M TCV ஒப்பந்தங்கள்.",
      },
      bn: {
        title: "Persistent Systems টানা 17তম প্রান্তিকে ধারাবাহিক প্রবৃদ্ধি অর্জন করেছে",
        summary: "হেলথকেয়ার ও BFSI প্ল্যাটফর্ম ইঞ্জিনিয়ারিং চুক্তি আয় বৃদ্ধিকে বড় IT সংস্থাগুলোর চেয়ে এগিয়ে রেখেছে।",
        articleParagraphs: [
          "বড় IT কোম্পানিগুলো ধীর প্রবৃদ্ধির মুখে পড়লেও Persistent Systems ক্লাউড ও প্রোডাক্ট ইঞ্জিনিয়ারিংয়ের মাধ্যমে 18%+ বার্ষিক প্রবৃদ্ধি ধরে রেখেছে।",
          "26%+ ROE এবং নামমাত্র ঋণের কারণে এটি একটি শক্তিশালী GARP শেয়ার।",
        ],
        keyCatalyst: "টানা 17তম প্রান্তিক প্রবৃদ্ধি + $520M TCV বুকিং।",
      },
      te: {
        title: "Persistent Systems వరుసగా 17వ త్రైమాసికంలో వృద్ధిని నమోదు చేసింది",
        summary: "హెల్త్‌కేర్ & BFSI ప్లాట్‌ఫారమ్ ఇంజనీరింగ్ డీల్స్ పెద్ద IT కంపెనీల కంటే ఆదాయ వృద్ధిని ముందుంచాయి.",
        articleParagraphs: [
          "పెద్ద IT కంపెనీలు నెమ్మదించినా, Persistent Systems క్లౌడ్ మరియు ప్రొడక్ట్ ఇంజనీరింగ్ ద్వారా 18%+ వార్షిక వృద్ధిని సాధిస్తోంది.",
          "26%+ ROE మరియు స్వల్ప రుణంతో ఇది బలమైన GARP అభ్యర్థిగా నిలుస్తుంది.",
        ],
        keyCatalyst: "వరుసగా 17వ త్రైమాసిక వృద్ధి + $520M TCV బుకింగ్స్.",
      },
    },
  },
  {
    id: "mt-polycab-cables",
    symbol: "POLYCAB",
    company: "Polycab India Ltd",
    sector: "Cables & Wires",
    exchange: "NSE",
    publishedDate: "2026-12-20",
    publishedPrice: 6890.0,
    currentPrice: 7125.0,
    dayChange: 63.0,
    dayChangePct: 0.89,
    title: "Power Grid Capex & Data Centre Demand Fuel Polycab's High-Voltage Mix",
    summary: "Backward integration and 25%+ domestic market share protect margins even during copper volatility.",
    news: [
      {
        headline: "Polycab commissions EHV cable expansion ahead of schedule in Halol",
        source: "BSE Corporate Update",
        date: "Dec 20, 2026",
      },
      {
        headline: "Export contribution rises to 11% of total cables & wires revenue",
        source: "Investor Deck",
        date: "Dec 18, 2026",
      },
    ],
    experts: [
      {
        expert: "Shruti Deshpande",
        role: "Infrastructure & Industrials Research",
        quote: "Polycab's distribution reach of 2.1 lakh+ retail outlets creates an unmatched moat in FMEG and wires.",
        stance: "Bullish",
      },
    ],
    articleParagraphs: [
      "Transmission capex, renewable evacuation, and hyperscale data centres all require specialised cables—a segment where Polycab leads India with backward-integrated copper rod manufacturing.",
      "With net cash on the balance sheet and 29% ROCE, Polycab converts infrastructure spending directly into free cash flow.",
    ],
    keyCatalyst: "EHV Cable Expansion + Net Cash + 29% ROCE.",
    translations: {
      hi: {
        title: "पावर ग्रिड कैपेक्स और डेटा सेंटर मांग से Polycab के हाई-वोल्टेज सेगमेंट को मजबूती",
        summary: "बैकवर्ड इंटीग्रेशन और 25%+ मार्केट शेयर कॉपर कीमतों के उतार-चढ़ाव में भी मार्जिन सुरक्षित रखते हैं।",
        articleParagraphs: [
          "ट्रांसमिशन कैपेक्स, रिन्यूएबल एनर्जी और डेटा सेंटर्स के लिए विशेष केबल्स की भारी मांग है—जहां Polycab भारत की अग्रणी कंपनी है।",
          "बैलेंस शीट पर नेट कैश और 29% ROCE के साथ Polycab इंफ्रास्ट्रक्चर खर्च को सीधे फ्री कैश फ्लो में बदलती है।",
        ],
        keyCatalyst: "EHV केबल विस्तार + नेट कैश + 29% ROCE।",
      },
      gu: {
        title: "પાવર ગ્રીડ કેપેક્સ અને ડેટા સેન્ટરની માંગથી Polycab ના હાઇ-વોલ્ટેજ મિક્સને વેગ",
        summary: "બેકવર્ડ ઇન્ટિગ્રેશન અને 25%+ બજાર હિસ્સો કોપરની વધઘટમાં પણ માર્જિનનું રક્ષણ કરે છે.",
        articleParagraphs: [
          "ટ્રાન્સમિશન કેપેક્સ, રિન્યુએબલ એનર્જી અને ડેટા સેન્ટર્સ માટે વિશિષ્ટ કેબલ્સની જરૂરિયાત વધી રહી છે, જ્યાં Polycab ભારતમાં અગ્રણી છે.",
          "નેટ કેશ બેલેન્સ શીટ અને 29% ROCE સાથે Polycab ઇન્ફ્રાસ્ટ્રક્ચર ખર્ચને સીધા ફ્રી કેશ ફ્લોમાં રૂપાંતરિત કરે છે.",
        ],
        keyCatalyst: "EHV કેબલ વિસ્તરણ + નેટ કેશ + 29% ROCE.",
      },
      mr: {
        title: "पॉवर ग्रिड कॅपेक्स आणि डेटा सेंटर मागणीमुळे Polycab च्या हाय-व्होल्टेज विभागास वेग",
        summary: "बॅकवर्ड इंटिग्रेशन आणि 25%+ बाजार हिस्सा तांब्याच्या किमतीतील चढउतारातही मार्जिन जपतात.",
        articleParagraphs: [
          "ट्रान्समिशन कॅपेक्स, अक्षय ऊर्जा आणि डेटा सेंटर्ससाठी विशेष केबल्सची मोठी मागणी आहे, जिथे Polycab आघाडीवर आहे.",
          "ताळेबंदावर निव्वळ रोख आणि 29% ROCE सह Polycab पायाभूत सुविधा खर्चाचे थेट फ्री कॅश फ्लोमध्ये रूपांतर करते.",
        ],
        keyCatalyst: "EHV केबल विस्तार + नेट कॅश + 29% ROCE.",
      },
      ta: {
        title: "மின் கட்டமைப்பு மற்றும் டேட்டா சென்டர் தேவையால் Polycab ஹை-வோல்டேஜ் பிரிவு வளர்ச்சி",
        summary: "பின்தங்கிய ஒருங்கிணைப்பு மற்றும் 25%+ சந்தைப் பங்கு தாமிர விலை மாற்றத்திலும் மார்ஜினைக் காக்கின்றன.",
        articleParagraphs: [
          "மின்சார பரிமாற்றம், புதுப்பிக்கத்தக்க ஆற்றல் மற்றும் டேட்டா சென்டர்களுக்கு சிறப்பு கேபிள்கள் தேவைப்படுகின்றன; இதில் Polycab முன்னணியில் உள்ளது.",
          "நிகர ரொக்கம் மற்றும் 29% ROCE உடன் வலுவான இலவச பணப்புழக்கத்தை உருவாக்குகிறது.",
        ],
        keyCatalyst: "EHV கேபிள் விரிவாக்கம் + நிகர ரொக்கம் + 29% ROCE.",
      },
      bn: {
        title: "পাওয়ার গ্রিড ক্যাপেক্স ও ডেটা সেন্টারের চাহিদায় Polycab-এর হাই-ভোল্টেজ বিভাগে গতি",
        summary: "ব্যাকওয়ার্ড ইন্টিগ্রেশন এবং 25%+ মার্কেট শেয়ার তামার দামের ওঠানামার মধ্যেও মার্জিন রক্ষা করে।",
        articleParagraphs: [
          "ট্রান্সমিশন ক্যাপেক্স, নবায়নযোগ্য শক্তি ও ডেটা সেন্টারের জন্য বিশেষায়িত কেবলের চাহিদায় Polycab ভারতে শীর্ষে রয়েছে।",
          "ব্যালেন্স শিটে নিট ক্যাশ এবং 29% ROCE-সহ সংস্থাটি শক্তিশালী ফ্রি ক্যাশ ফ্লো তৈরি করে।",
        ],
        keyCatalyst: "EHV কেবল সম্প্রসারণ + নিট ক্যাশ + 29% ROCE।",
      },
      te: {
        title: "పవర్ గ్రిడ్ క్యాపెక్స్ & డేటా సెంటర్ డిమాండ్‌తో Polycab హై-వోల్టేజ్ విభాగానికి ఊపు",
        summary: "బ్యాక్‌వర్డ్ ఇంటిగ్రేషన్ మరియు 25%+ మార్కెట్ వాటా రాగి ధరల హెచ్చుతగ్గుల్లోనూ మార్జిన్‌లను కాపాడుతాయి.",
        articleParagraphs: [
          "ట్రాన్స్‌మిషన్ క్యాపెక్స్, పునరుత్పాదక శక్తి మరియు డేటా సెంటర్ల కోసం ప్రత్యేక కేబుళ్లలో Polycab అగ్రగామిగా ఉంది.",
          "నెట్ క్యాష్ మరియు 29% ROCE తో బలమైన ఫ్రీ క్యాష్ ఫ్లోను అందిస్తుంది.",
        ],
        keyCatalyst: "EHV కేబుల్ విస్తరణ + నెట్ క్యాష్ + 29% ROCE.",
      },
    },
  },
  {
    id: "mt-dixon-ems",
    symbol: "DIXON",
    company: "Dixon Technologies (India) Ltd",
    sector: "Electronics Manufacturing (EMS)",
    exchange: "NSE",
    publishedDate: "2026-12-22",
    publishedPrice: 15240.0,
    currentPrice: 15690.0,
    dayChange: 195.0,
    dayChangePct: 1.26,
    title: "Dixon Smartphone & IT Hardware PLI Volumes Scale Rapidly",
    summary: "Asset-turn discipline keeps ROCE above 35% despite operating on thin 4% assembly margins.",
    news: [
      {
        headline: "Dixon begins commercial laptop assembly under IT Hardware PLI 2.0",
        source: "NSE Announcement",
        date: "Dec 22, 2026",
      },
      {
        headline: "Smartphone export volumes cross 3.2 million units in Q3",
        source: "Industry Report",
        date: "Dec 21, 2026",
      },
    ],
    experts: [
      {
        expert: "Arjun Krishnan",
        role: "Manufacturing & PLI Strategist",
        quote: "Never judge an EMS player by OPM alone; Dixon's 7× fixed-asset turnover is the real driver of 35%+ ROCE.",
        stance: "Accumulate",
      },
    ],
    articleParagraphs: [
      "Dixon Technologies proves a core Module 4 lesson: low-margin businesses can still earn exceptional ROCE if asset turnover is high and working capital is tight.",
      "With global smartphone brands expanding India assembly, Dixon's scale advantage makes it difficult for smaller EMS rivals to match pricing.",
    ],
    keyCatalyst: "IT Hardware PLI 2.0 + 7× Asset Turnover.",
    translations: {
      hi: {
        title: "Dixon के स्मार्टफोन और IT हार्डवेयर PLI वॉल्यूम में तेज उछाल",
        summary: "4% के कम असेंबली मार्जिन के बावजूद उच्च एसेट-टर्नओवर के कारण ROCE 35% से ऊपर बना हुआ है।",
        articleParagraphs: [
          "Dixon Technologies मॉड्यूल 4 का एक अहम सबक सिखाती है: कम मार्जिन वाला बिजनेस भी बेहतरीन ROCE कमा सकता है यदि एसेट टर्नओवर तेज हो।",
          "ग्लोबल स्मार्टफोन ब्रांड्स के भारत में निर्माण बढ़ाने से Dixon का स्केल एडवांटेज और मजबूत हो रहा है।",
        ],
        keyCatalyst: "IT हार्डवेयर PLI 2.0 + 7× एसेट टर्नओवर।",
      },
      gu: {
        title: "Dixon ના સ્માર્ટફોન અને IT હાર્ડવેર PLI વોલ્યુમમાં ઝડપી વધારો",
        summary: "4% જેવા ઓછા એસેમ્બલી માર્જિન છતાં ઊંચા એસેટ-ટર્નઓવરને કારણે ROCE 35% થી ઉપર રહે છે.",
        articleParagraphs: [
          "Dixon Technologies મોડ્યુલ 4 નો મહત્વનો પાઠ સાબિત કરે છે: જો એસેટ ટર્નઓવર ઊંચો હોય તો ઓછા માર્જિન ધરાવતો વ્યવસાય પણ શ્રેષ્ઠ ROCE આપી શકે છે.",
          "વૈશ્વિક સ્માર્ટફોન બ્રાન્ડ્સ ભારતમાં ઉત્પાદન વધારી રહી હોવાથી Dixon ની સ્પર્ધાત્મક સ્થિતિ વધુ મજબૂત બની છે.",
        ],
        keyCatalyst: "IT હાર્ડવેર PLI 2.0 + 7× એસેટ ટર્નઓવર.",
      },
      mr: {
        title: "Dixon च्या स्मार्टफोन आणि IT हार्डवेअर PLI व्हॉल्यूममध्ये वेगवान वाढ",
        summary: "4% कमी असेंबली मार्जिन असूनही उच्च अॅसेट-टर्नओव्हरमुळे ROCE 35% च्या वर टिकून आहे.",
        articleParagraphs: [
          "Dixon Technologies हे सिद्ध करते की अॅसेट टर्नओव्हर वेगवान असल्यास कमी मार्जिन असलेला व्यवसायही उत्तम ROCE मिळवू शकतो.",
          "जागतिक स्मार्टफोन ब्रँड्स भारतातील उत्पादन वाढवत असल्याने Dixon चा स्केल फायदा अधिक मजबूत होत आहे.",
        ],
        keyCatalyst: "IT हार्डवेअर PLI 2.0 + 7× अॅसेट टर्नओव्हर.",
      },
      ta: {
        title: "Dixon ஸ்மார்ட்போன் மற்றும் IT ஹார்டுவேர் PLI அளவுகள் வேகமாக உயர்கின்றன",
        summary: "4% குறைந்த அசெம்பிளி மார்ஜின் இருந்தாலும் அதிக சொத்து சுழற்சி ROCE-ஐ 35% க்கு மேல் வைத்திருக்கிறது.",
        articleParagraphs: [
          "சொத்து சுழற்சி வேகமாக இருந்தால் குறைந்த மார்ஜின் வணிகமும் சிறந்த ROCE ஈட்ட முடியும் என்பதை Dixon நிரூபிக்கிறது.",
          "உலகளாவிய பிராண்டுகள் இந்திய உற்பத்தியை விரிவுபடுத்துவது Dixon-க்கு பெரிய பலமாக உள்ளது.",
        ],
        keyCatalyst: "IT ஹார்டுவேர் PLI 2.0 + 7× சொத்து சுழற்சி.",
      },
      bn: {
        title: "Dixon-এর স্মার্টফোন ও IT হার্ডওয়্যার PLI ভলিউম দ্রুত বাড়ছে",
        summary: "4% কম অ্যাসেম্বলি মার্জিন সত্ত্বেও উচ্চ অ্যাসেট টার্নওভারের কারণে ROCE 35%-এর উপরে রয়েছে।",
        articleParagraphs: [
          "Dixon Technologies প্রমাণ করে যে অ্যাসেট টার্নওভার দ্রুত হলে কম মার্জিনের ব্যবসাও চমৎকার ROCE অর্জন করতে পারে।",
          "বিশ্বব্যাপী স্মার্টফোন ব্র্যান্ডগুলো ভারতে উৎপাদন বাড়ানোয় Dixon-এর স্কেল সুবিধা আরও দৃঢ় হচ্ছে।",
        ],
        keyCatalyst: "IT হার্ডওয়্যার PLI 2.0 + 7× অ্যাসেট টার্নওভার।",
      },
      te: {
        title: "Dixon స్మార్ట్‌ఫోన్ & IT హార్డ్‌వేర్ PLI వాల్యూమ్‌లు వేగంగా పెరుగుతున్నాయి",
        summary: "4% తక్కువ అసెంబ్లీ మార్జిన్ ఉన్నప్పటికీ అధిక అసెట్ టర్నోవర్ కారణంగా ROCE 35% పైన కొనసాగుతోంది.",
        articleParagraphs: [
          "అసెట్ టర్నోవర్ వేగంగా ఉంటే తక్కువ మార్జిన్ వ్యాపారం కూడా అద్భుతమైన ROCE సాధించగలదని Dixon నిరూపిస్తోంది.",
          "గ్లోబల్ స్మార్ట్‌ఫోన్ బ్రాండ్లు భారత తయారీని పెంచడం Dixonకు బలమైన ప్రయోజనాన్ని ఇస్తోంది.",
        ],
        keyCatalyst: "IT హార్డ్‌వేర్ PLI 2.0 + 7× అసెట్ టర్నోవర్.",
      },
    },
  },
  {
    id: "mt-icici-bank",
    symbol: "ICICIBANK",
    company: "ICICI Bank Ltd",
    sector: "Private Sector Banking",
    exchange: "NSE",
    publishedDate: "2026-12-22",
    publishedPrice: 1295.0,
    currentPrice: 1318.5,
    dayChange: 11.2,
    dayChangePct: 0.86,
    title: "ICICI Bank Sustains 2.3% RoA with Industry-Low Net NPA of 0.42%",
    summary: "Granular SME and retail deposit franchise insulates Net Interest Margins against rate-cycle shifts.",
    news: [
      {
        headline: "ICICI Bank Q3 credit growth clocks 16.4% YoY with benign credit costs",
        source: "Exchange Filing",
        date: "Dec 22, 2026",
      },
    ],
    experts: [
      {
        expert: "Ananya Deshmukh",
        role: "BFSI & Capital Markets Strategist",
        quote: "Consistent 2.3%+ RoA and clean underwriting make ICICI Bank the benchmark for private banking quality.",
        stance: "Bullish",
      },
    ],
    articleParagraphs: [
      "When analysing banks (Module 9), Return on Assets (RoA) and Net NPA matter far more than raw loan growth. ICICI Bank has steadily improved its liability franchise while keeping credit costs below 0.5%.",
      "Its digital ecosystem (iMobile) continues to drive low-cost CASA deposits across urban and semi-urban branches.",
    ],
    keyCatalyst: "2.3% RoA + 0.42% Net NPA + Granular CASA.",
    translations: {
      hi: {
        title: "ICICI Bank ने 0.42% के न्यूनतम नेट NPA के साथ 2.3% RoA बरकरार रखा",
        summary: "मजबूत रिटेल और SME डिपॉजिट फ्रेंचाइजी ब्याज दरों के बदलाव के बीच भी NIM को सुरक्षित रखती है।",
        articleParagraphs: [
          "बैंकों के विश्लेषण (मॉड्यूल 9) में लोन ग्रोथ से ज्यादा RoA और नेट NPA मायने रखते हैं। ICICI Bank ने क्रेडिट कॉस्ट 0.5% से नीचे रखते हुए लगातार मजबूत प्रदर्शन किया है।",
          "इसका डिजिटल इकोसिस्टम कम लागत वाले CASA डिपॉजिट जुटाने में लगातार मदद कर रहा है।",
        ],
        keyCatalyst: "2.3% RoA + 0.42% नेट NPA + मजबूत CASA।",
      },
      gu: {
        title: "ICICI Bank એ 0.42% ની નીચી નેટ NPA સાથે 2.3% RoA જાળવી રાખ્યો",
        summary: "મજબૂત રિટેલ અને SME ડિપોઝિટ ફ્રેન્ચાઇઝી વ્યાજદરના ફેરફાર વચ્ચે પણ નેટ ઇન્ટરેસ્ટ માર્જિનનું રક્ષણ કરે છે.",
        articleParagraphs: [
          "બેંકોનું વિશ્લેષણ (મોડ્યુલ 9) કરતી વખતે લોન વૃદ્ધિ કરતાં RoA અને નેટ NPA વધુ મહત્વના છે. ICICI Bank એ ક્રેડિટ કોસ્ટ 0.5% થી નીચે રાખીને સ્થિર ગુણવત્તા જાળવી છે.",
          "તેનું ડિજિટલ ઇકોસિસ્ટમ શહેરી અને અર્ધ-શહેરી શાખાઓમાં ઓછા ખર્ચના CASA ડિપોઝિટ આકર્ષવામાં મદદ કરે છે.",
        ],
        keyCatalyst: "2.3% RoA + 0.42% નેટ NPA + મજબૂત CASA.",
      },
      mr: {
        title: "ICICI Bank ने 0.42% नीचांकी निव्वळ NPA सह 2.3% RoA कायम राखला",
        summary: "मजबूत रिटेल आणि SME ठेव फ्रँचायझी व्याजदर बदलांमध्येही NIM सुरक्षित ठेवते.",
        articleParagraphs: [
          "बँकांचे विश्लेषण करताना कर्ज वाढीपेक्षा RoA आणि निव्वळ NPA अधिक महत्त्वाचे असतात. ICICI Bank ने क्रेडिट कॉस्ट 0.5% च्या खाली ठेवून सातत्यपूर्ण गुणवत्ता दाखवली आहे.",
          "त्यांची डिजिटल इकोसिस्टम कमी खर्चाच्या CASA ठेवी वाढवण्यास मदत करत आहे.",
        ],
        keyCatalyst: "2.3% RoA + 0.42% निव्वळ NPA + मजबूत CASA.",
      },
      ta: {
        title: "ICICI Bank 0.42% குறைந்த நிகர NPA உடன் 2.3% RoA-ஐத் தக்கவைத்துள்ளது",
        summary: "வலுவான சில்லறை மற்றும் SME வைப்புத்தொகை வட்டி விகித மாற்றங்களிலும் NIM-ஐப் பாதுகாக்கிறது.",
        articleParagraphs: [
          "வங்கிகளை ஆய்வு செய்யும்போது கடன் வளர்ச்சியை விட RoA மற்றும் நிகர NPA முக்கியமானவை. ICICI Bank கடன் செலவுகளை 0.5% க்குக் கீழ் வைத்துள்ளது.",
          "அதன் டிஜிட்டல் தளம் குறைந்த செலவு CASA வைப்புகளை ஈர்க்க உதவுகிறது.",
        ],
        keyCatalyst: "2.3% RoA + 0.42% நிகர NPA + வலுவான CASA.",
      },
      bn: {
        title: "ICICI Bank 0.42% সর্বনিম্ন নিট NPA-সহ 2.3% RoA বজায় রেখেছে",
        summary: "শক্তিশালী খুচরা ও SME ডিপোজিট ফ্র্যাঞ্চাইজি সুদের হারের পরিবর্তনেও NIM সুরক্ষিত রাখে।",
        articleParagraphs: [
          "ব্যাংক বিশ্লেষণে ঋণ বৃদ্ধির চেয়ে RoA এবং নিট NPA বেশি গুরুত্বপূর্ণ। ICICI Bank ক্রেডিট খরচ 0.5%-এর নিচে রেখেছে।",
          "এর ডিজিটাল ইকোসিস্টেম কম খরচের CASA ডিপোজিট বাড়াতে সহায়তা করছে।",
        ],
        keyCatalyst: "2.3% RoA + 0.42% নিট NPA + শক্তিশালী CASA।",
      },
      te: {
        title: "ICICI Bank 0.42% తక్కువ నెట్ NPA తో 2.3% RoA ను కొనసాగిస్తోంది",
        summary: "బలమైన రిటైల్ మరియు SME డిపాజిట్ ఫ్రాంచైజీ వడ్డీ రేట్ల మార్పులలోనూ NIM ను కాపాడుతుంది.",
        articleParagraphs: [
          "బ్యాంకుల విశ్లేషణలో రుణ వృద్ధి కంటే RoA మరియు నెట్ NPA చాలా ముఖ్యం. ICICI Bank క్రెడిట్ ఖర్చులను 0.5% కంటే తక్కువగా ఉంచింది.",
          "దీని డిజిటల్ ఎకోసిస్టమ్ తక్కువ ఖర్చు CASA డిపాజిట్లను ఆకర్షించడంలో సహాయపడుతోంది.",
        ],
        keyCatalyst: "2.3% RoA + 0.42% నెట్ NPA + బలమైన CASA.",
      },
    },
  },
  {
    id: "mt-tatapower-energy",
    symbol: "TATAPOWER",
    company: "Tata Power Company Ltd",
    sector: "Power & Renewables",
    exchange: "NSE",
    publishedDate: "2026-12-15",
    publishedPrice: 418.0,
    currentPrice: 406.5,
    dayChange: -4.2,
    dayChangePct: -1.02,
    title: "Tata Power Ramps Solar Manufacturing & Rooftop Order Book Past 5 GW",
    summary: "Short-term thermal coal margin normalisation offsets strong solar EPC execution in Q3.",
    news: [
      {
        headline: "Tata Power Solar wins ₹1,900 Cr utility-scale solar + BESS contract",
        source: "BSE Filing",
        date: "Dec 15, 2026",
      },
    ],
    experts: [
      {
        expert: "Siddharth Menon",
        role: "PSU & Capital Goods Analyst",
        quote: "Watch debt-to-EBITDA during the ₹20,000 Cr annual renewable capex cycle; long-term mix shift is positive.",
        stance: "Neutral",
      },
    ],
    articleParagraphs: [
      "Tata Power is transitioning from legacy coal generation toward solar cell manufacturing, rooftop solar, and EV charging infrastructure.",
      "Because renewable capex is front-loaded, investors should track Net Debt-to-EBITDA alongside project commissioning milestones.",
    ],
    keyCatalyst: "4.3 GW Cell/Module Plant + Rooftop Solar Leadership.",
    translations: {
      hi: {
        title: "Tata Power की सोलर मैन्युफैक्चरिंग और रूफटॉप ऑर्डर बुक 5 GW के पार",
        summary: "Q3 में मजबूत सोलर EPC निष्पादन के बीच थर्मल कोल मार्जिन का सामान्य होना शॉर्ट-टर्म दबाव डाल रहा है।",
        articleParagraphs: [
          "Tata Power पारंपरिक कोयला आधारित बिजली उत्पादन से सोलर सेल मैन्युफैक्चरिंग, रूफटॉप सोलर और EV चार्जिंग इंफ्रास्ट्रक्चर की ओर बढ़ रही है।",
          "रिन्यूएबल कैपेक्स शुरुआत में अधिक होने के कारण निवेशकों को नेट डेट-टू-EBITDA पर नजर रखनी चाहिए।",
        ],
        keyCatalyst: "4.3 GW सेल/मॉड्यूल प्लांट + रूफटॉप सोलर नेतृत्व।",
      },
      gu: {
        title: "Tata Power ની સોલાર મેન્યુફેક્ચરિંગ અને રૂફટોપ ઓર્ડર બુક 5 GW ને પાર",
        summary: "Q3 માં મજબૂત સોલાર EPC કામગીરી વચ્ચે થર્મલ કોલ માર્જિનમાં સામાન્ય ઘટાડો ટૂંકા ગાળાનું દબાણ લાવે છે.",
        articleParagraphs: [
          "Tata Power પરંપરાગત કોલસા આધારિત વીજ ઉત્પાદનમાંથી સોલાર સેલ ઉત્પાદન, રૂફટોપ સોલાર અને EV ચાર્જિંગ ઇન્ફ્રાસ્ટ્રક્ચર તરફ આગળ વધી રહી છે.",
          "રિન્યુએબલ કેપેક્સ શરૂઆતમાં વધારે હોવાથી રોકાણકારોએ નેટ ડેટ-ટુ-EBITDA પર નજર રાખવી જોઈએ.",
        ],
        keyCatalyst: "4.3 GW સેલ/મોડ્યુલ પ્લાન્ટ + રૂફટોપ સોલાર નેતૃત્વ.",
      },
      mr: {
        title: "Tata Power ची सोलार उत्पादन आणि रूफटॉप ऑर्डर बुक 5 GW च्या पुढे",
        summary: "Q3 मधील मजबूत सोलार EPC कामगिरीदरम्यान थर्मल कोळसा मार्जिन सामान्य होण्यामुळे अल्पकालीन दबाव आहे.",
        articleParagraphs: [
          "Tata Power पारंपरिक कोळसा वीज निर्मितीपासून सोलार सेल उत्पादन, रूफटॉप सोलार आणि EV चार्जिंग पायाभूत सुविधांकडे वळत आहे.",
          "अक्षय ऊर्जा कॅपेक्स सुरुवातीला जास्त असल्याने गुंतवणूकदारांनी निव्वळ कर्ज-ते-EBITDA वर लक्ष ठेवावे.",
        ],
        keyCatalyst: "4.3 GW सेल/मॉड्यूल प्लांट + रूफटॉप सोलार नेतृत्व.",
      },
      ta: {
        title: "Tata Power சூரிய சக்தி உற்பத்தி மற்றும் ரூஃப்டாப் ஆர்டர் புக் 5 GW-ஐத் தாண்டியது",
        summary: "Q3 சூரிய சக்தி EPC செயல்பாடு வலுவாக இருந்தாலும் வெப்ப நிலக்கரி மார்ஜின் சற்று குறைந்துள்ளது.",
        articleParagraphs: [
          "Tata Power பாரம்பரிய நிலக்கரி மின்சாரத்திலிருந்து சூரிய மின்கல உற்பத்தி, ரூஃப்டாப் சோலார் மற்றும் EV சார்ஜிங் நோக்கி மாறி வருகிறது.",
          "புதுப்பிக்கத்தக்க ஆற்றல் மூலதனச் செலவு அதிகம் என்பதால் நிகர கடன்-EBITDA விகிதத்தைக் கவனிக்க வேண்டும்.",
        ],
        keyCatalyst: "4.3 GW செல்/மாட்யூல் ஆலை + ரூஃப்டாப் சோலார் தலைமை.",
      },
      bn: {
        title: "Tata Power-এর সোলার উৎপাদন ও রুফটপ অর্ডার বুক 5 GW ছাড়িয়েছে",
        summary: "Q3-তে শক্তিশালী সোলার EPC বাস্তবায়নের মাঝেও থার্মাল কয়লার মার্জিন স্বাভাবিক হওয়ায় স্বল্পমেয়াদী চাপ রয়েছে।",
        articleParagraphs: [
          "Tata Power প্রচলিত কয়লা বিদ্যুৎ থেকে সোলার সেল উৎপাদন, রুফটপ সোলার এবং EV চার্জিং অবকাঠামোর দিকে রূপান্তরিত হচ্ছে।",
          "নবায়নযোগ্য ক্যাপেক্স শুরুতে বেশি হওয়ায় বিনিয়োগকারীদের নিট ঋণ-টু-EBITDA নজরে রাখা উচিত।",
        ],
        keyCatalyst: "4.3 GW সেল/মডিউল প্ল্যান্ট + রুফটপ সোলার নেতৃত্ব।",
      },
      te: {
        title: "Tata Power సోలార్ తయారీ & రూఫ్‌టాప్ ఆర్డర్ బుక్ 5 GW దాటింది",
        summary: "Q3 లో బలమైన సోలార్ EPC అమలు ఉన్నప్పటికీ థర్మల్ బొగ్గు మార్జిన్ సాధారణ స్థితికి రావడం స్వల్ప ఒత్తిడిని తెస్తోంది.",
        articleParagraphs: [
          "Tata Power సంప్రదాయ బొగ్గు విద్యుత్ నుండి సోలార్ సెల్ తయారీ, రూఫ్‌టాప్ సోలార్ మరియు EV ఛార్జింగ్ వైపు మళ్లుతోంది.",
          "పునరుత్పాదక క్యాపెక్స్ ముందుగా ఎక్కువగా ఉంటుంది కాబట్టి నెట్ డెట్-టు-EBITDA ను గమనించాలి.",
        ],
        keyCatalyst: "4.3 GW సెల్/మాడ్యూల్ ప్లాంట్ + రూఫ్‌టాప్ సోలార్ నాయకత్వం.",
      },
    },
  },
];

export interface IpoItem {
  id: string;
  company: string;
  sector: string;
  status: "upcoming" | "recent";
  board: "Mainboard" | "SME";
  dateLabel: string; // e.g., "Dec 29 – Dec 31, 2026" or "Listed Dec 12, 2026"
  sortDate: string; // YYYY-MM-DD
  priceBand: string;
  issueSizeCr: number;
  freshIssuePct: number;
  ofsPct: number;
  lotSize: number;
  minInvestment: string;
  peMultiple: string;
  objectsOfIssue: string;
  verdict: "Subscribe (Long Term)" | "Listing Gains / Watch" | "Neutral / Selective";
  // For recent past IPOs
  issuePrice?: number;
  listingPrice?: number;
  currentPrice?: number;
  // Detailed article content
  companyBackground: string[];
  strengths: string[];
  risks: string[];
  analystNote: string;
}

export const IPO_LIST: IpoItem[] = [
  {
    id: "ipo-bharat-grid",
    company: "Bharat Grid Power Solutions Ltd",
    sector: "Power Transmission & Smart Meters",
    status: "upcoming",
    board: "Mainboard",
    dateLabel: "Dec 29 – Dec 31, 2026",
    sortDate: "2026-12-29",
    priceBand: "₹410 – ₹432",
    issueSizeCr: 1850,
    freshIssuePct: 72,
    ofsPct: 28,
    lotSize: 34,
    minInvestment: "₹14,688",
    peMultiple: "26.4× FY26E",
    objectsOfIssue: "₹950 Cr for new transformer & smart-meter plant + ₹380 Cr debt repayment",
    verdict: "Subscribe (Long Term)",
    companyBackground: [
      "Founded in 2008 and headquartered in Pune, Bharat Grid Power Solutions manufactures high-voltage substation transformers, smart AMI meters, and grid-automation switchgear for state utilities and private renewable parks.",
      "Over the last 3 years, revenue grew at 31% CAGR to ₹2,140 Cr with 19.2% EBITDA margins and 24% ROCE, backed by a ₹5,400 Cr executable order book.",
    ],
    strengths: [
      "72% Fresh Issue goes directly into capacity expansion and debt reduction (post-IPO Debt/Equity drops to 0.1×).",
      "Reasonably priced at 26.4× P/E vs listed peers trading at 38×–45×.",
    ],
    risks: [
      "62% of revenue comes from state electricity boards (DISCOMs), which can stretch receivable days.",
      "Copper and CRGO steel price spikes can temporarily squeeze margins.",
    ],
    analystNote: "Clean balance-sheet deleveraging + high fresh-issue ratio + valuation discount to peers makes it attractive for long-term investors.",
  },
  {
    id: "ipo-zenmed-diagnostics",
    company: "ZenMed Diagnostics & Labs Ltd",
    sector: "Healthcare & Diagnostics",
    status: "upcoming",
    board: "Mainboard",
    dateLabel: "Jan 05 – Jan 07, 2027",
    sortDate: "2027-01-05",
    priceBand: "₹620 – ₹652",
    issueSizeCr: 1120,
    freshIssuePct: 35,
    ofsPct: 65,
    lotSize: 23,
    minInvestment: "₹14,996",
    peMultiple: "48.5× FY26E",
    objectsOfIssue: "₹390 Cr for 18 regional reference labs in Tier-2/3 cities; rest is PE investor OFS",
    verdict: "Neutral / Selective",
    companyBackground: [
      "ZenMed operates 42 NABL-accredited diagnostic centres and 1,100+ collection hubs across Maharashtra, Gujarat, and MP, focusing on specialised pathology and radiology.",
      "Chronic wellness packages now contribute 38% of revenue, lifting gross margins to 74% with strong free cash flow conversion.",
    ],
    strengths: [
      "Asset-light hub-and-spoke collection model delivers 29% ROCE and negative working capital.",
      "Strong brand recall in Western India with expanding specialised test menu.",
    ],
    risks: [
      "65% Offer for Sale (OFS) means most IPO proceeds go to exiting private equity investors.",
      "Rich 48.5× P/E leaves limited near-term margin of safety if competition intensifies.",
    ],
    analystNote: "High-quality business, but heavy OFS and 48.5× pricing suggest waiting for post-listing price discovery.",
  },
  {
    id: "ipo-aether-semicon",
    company: "Aether EMS & Semiconductors Ltd",
    sector: "Electronics Manufacturing (EMS)",
    status: "recent",
    board: "Mainboard",
    dateLabel: "Listed Dec 18, 2026",
    sortDate: "2026-12-18",
    priceBand: "₹315 – ₹332",
    issueSizeCr: 940,
    freshIssuePct: 85,
    ofsPct: 15,
    lotSize: 45,
    minInvestment: "₹14,940",
    peMultiple: "34.0× at Issue",
    objectsOfIssue: "₹680 Cr for PLI-backed SMT lines & OSAT packaging facility in Tamil Nadu",
    verdict: "Subscribe (Long Term)",
    issuePrice: 332,
    listingPrice: 418,
    currentPrice: 446.5,
    companyBackground: [
      "Aether EMS provides PCB assembly, box-build electronics, and EV power-control modules for automotive and telecom OEMs, benefiting from India's PLI scheme.",
      "Post-listing, the stock debuted at ₹418 (+25.9% listing gain) and has held strong institutional buying up to ₹446.50.",
    ],
    strengths: [
      "85% Fresh Issue funded new SMT lines that double revenue capacity by FY28.",
      "Long-term sticky contracts with top 3 Indian EV two-wheeler makers.",
    ],
    risks: [
      "Thin 9.5% operating margins typical of EMS assembly require tight inventory control.",
    ],
    analystNote: "Post-listing Q3 order inflows confirm strong ramp-up; long-term holders can trail stop-loss or accumulate on dips.",
  },
  {
    id: "ipo-kaveri-fintech",
    company: "Kaveri Wealth & Tech Services Ltd",
    sector: "WealthTech & Distribution",
    status: "recent",
    board: "Mainboard",
    dateLabel: "Listed Dec 04, 2026",
    sortDate: "2026-12-04",
    priceBand: "₹490 – ₹515",
    issueSizeCr: 760,
    freshIssuePct: 20,
    ofsPct: 80,
    lotSize: 29,
    minInvestment: "₹14,935",
    peMultiple: "52.0× at Issue",
    objectsOfIssue: "80% OFS by early backers; ₹150 Cr for tech & wealth advisory expansion",
    verdict: "Listing Gains / Watch",
    issuePrice: 515,
    listingPrice: 542,
    currentPrice: 484.0,
    companyBackground: [
      "Kaveri Wealth distributes mutual funds, AIFs, and bonds to HNI clients across 14 cities with ₹48,000 Cr in Assets Under Advisory.",
      "Despite a mild +5.2% listing pop at ₹542, post-listing profit booking pulled the stock below its ₹515 issue price as 80% OFS supply weighed on sentiment.",
    ],
    strengths: [
      "Recurring trail-commission revenue provides predictable cash flow.",
    ],
    risks: [
      "80% OFS + steep 52× issue P/E left little room for post-listing upside.",
      "Regulatory fee-cap changes by SEBI can compress distribution margins.",
    ],
    analystNote: "Classic lesson in why heavy-OFS, richly priced IPOs often cool below issue price after listing.",
  },
];
