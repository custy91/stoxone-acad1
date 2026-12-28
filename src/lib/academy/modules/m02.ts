import { ModuleClass } from "../types";

export const MODULE_2: ModuleClass = {
  n: 2,
  level: 1,
  levelLabel: "Beginner",
  title: "Business Analysis",
  short: "Business Models",
  blurb: "Business models, B2B vs B2C, manufacturing vs services, demand/supply, moats, scalability & emerging sectors.",
  topicsCount: 12,
  syllabusTopics: [
    "What is fundamental analysis?",
    "Understanding a business model",
    "Products and services",
    "Revenue generation models",
    "Industry & sector classification",
    "B2B vs B2C businesses",
    "Manufacturing vs service",
    "Demand and supply",
    "Competitive advantages & moats",
    "Identifying scalable businesses",
    "Cyclical vs non-cyclical",
    "Emerging industries in India",
  ],
  practical: "Analyse the business models of Asian Paints, Trent, BEL, HDFC Bank and Tata Motors.",
  points: [
    "Fundamental analysis studies the real business behind the ticker: products, customers, unit economics, and industry tailwinds.",
    "B2B (BEL, TCS) depends on contracts and client retention; B2C (Asian Paints, Trent) depends on brand pull and distribution.",
    "Economic moats (switching costs, network effects, cost scale, regulation) protect high ROCE from competitors.",
    "Scalable asset-light businesses and emerging Indian industries (EMS, Defence, Renewables) compound faster than cyclicals.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Unit Economics", expr: "Revenue per Unit − Variable Cost per Unit", note: "Must be positive before scaling" },
      { name: "Moat Proof", expr: "ROCE > 20% sustained for 10+ years", note: "Financial signature of a competitive advantage" },
    ],
    checklist: [
      "Explain how the company makes money in two plain sentences.",
      "Identify whether it is B2B or B2C, Manufacturing or Services, Cyclical or Non-cyclical.",
      "Name the specific moat stopping rivals from stealing its profit margins.",
    ],
  },
  lessons: [
    {
      title: "Business Models, Products & Revenue Streams",
      cards: [
        {
          id: "m2-b2b-b2c",
          title: "B2B vs B2C & Manufacturing vs Services",
          body: [
            "Fundamental analysis starts with understanding the actual business before ever looking at ratios or stock charts. Ask four basic questions: What exact product or service does the company sell? Who is the customer? Why do customers choose them over rivals? And how does cash flow into the bank?",
            "B2C businesses (like Asian Paints, Trent, Titan) sell to millions of retail consumers — their success depends on brand trust, pricing power, and store/dealer distribution. B2B businesses (like BEL, HAL, KPIT Tech) sell to enterprises or governments — their success depends on engineering capability, client stickiness, and multi-year order books.",
            "Similarly, Manufacturing firms invest heavily in plants and raw-material inventory, whereas Service firms (like TCS or CDSL) are asset-light with high operating margins and minimal capex.",
          ],
          deeper: {
            more: [
              "Read the 'Management Discussion & Analysis' (MD&A) section in the company's Annual Report — in 20 minutes it explains the entire business model, revenue split, and industry landscape in plain English.",
            ],
            example: {
              steps: [
                "Asian Paints: B2C Manufacturing — 70,000+ dealers, strong brand pull",
                "Trent (Zudio): B2C Retail — fast fashion, rapid store rollout",
                "BEL: B2B Defence Manufacturing — ₹70,000+ Cr government order book",
              ],
              result: "Always match your research checklist to the company's business model.",
            },
          },
          key: "Knowing whether a business is B2B or B2C tells you whether to track Order Books or Brand/Same-Store Sales.",
          reveal: "You mapped Indian blue-chips by customer type and operating model.",
          game: {
            type: "sort-match",
            goal: "Sort each Indian company into B2C Consumer vs B2B Enterprise/Defence.",
            hints: ["Trent & Asian Paints sell to households; BEL & KPIT sell to governments/OEMs."],
            params: {
              prompt: "Classify each Indian business model:",
              buckets: [
                { id: "b2c", label: "B2C (Consumer)", desc: "Brand & retail distribution" },
                { id: "b2b", label: "B2B (Enterprise / Govt)", desc: "Contracts & order books" },
              ],
              items: [
                { id: "trent", label: "Trent (Zudio / Westside retail)", bucket: "b2c" },
                { id: "bel", label: "BEL (Defence radar & electronics)", bucket: "b2b" },
                { id: "ap", label: "Asian Paints (Decorative paints)", bucket: "b2c" },
                { id: "kpit", label: "KPIT Tech (Auto embedded software)", bucket: "b2b" },
              ],
            },
          },
        },
        {
          id: "m2-demand-supply",
          title: "Demand, Supply & Pricing Power",
          body: [
            "Every business sits inside a supply-and-demand equation. When industry demand exceeds available supply (for example, power equipment or defence electronics during a capex boom), companies enjoy strong pricing power and expanding profit margins.",
            "Conversely, when everyone in an industry builds excess capacity at the same time (commodities, generic chemicals), oversupply forces price cuts and margin compression.",
            "A company with true pricing power can pass raw-material inflation to customers without losing sales volume — protecting its profits even in tough macro environments.",
          ],
          deeper: {
            more: [
              "Check how a company's Gross Margin behaved during the 2021–22 commodity inflation spike: companies that held their margins proved real pricing power.",
            ],
          },
          key: "Pricing power exists when customers keep buying even after a 5% price hike.",
          reveal: "You saw how supply constraints and brand loyalty create pricing power.",
          game: {
            type: "predict-reveal",
            goal: "Predict how raw-material inflation affects two different business models.",
            hints: ["Brands with pricing power pass cost increases to customers."],
            params: {
              scenario: "Raw material costs jump 15% across the industry. Brand Leader passes a 12% price hike to customers without losing volume. Generic Competitor cannot raise prices without losing orders.",
              metrics: [
                { label: "Cost Inflation", value: "+15%", tone: "bad" },
                { label: "Leader Price Hike", value: "+12%", tone: "good" },
                { label: "Generic Price Hike", value: "0%", tone: "bad" },
              ],
              question: "What happens to industry market share over the next 2 years?",
              choices: [
                {
                  id: "c1",
                  label: "Brand Leader protects margins and gains share as weak rivals struggle",
                  correct: true,
                  outcome: "Correct! Inflation often strengthens moat leaders by squeezing unbranded competitors.",
                },
                {
                  id: "c2",
                  label: "Generic Competitor becomes more profitable",
                  correct: false,
                  outcome: "Without pricing power, rising input costs directly crush operating margins.",
                },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Economic Moats & Scalability",
      cards: [
        {
          id: "m2-moat-spotter",
          title: "Competitive Advantages & Economic Moats",
          body: [
            "In capitalism, high profits act like a magnet — competitors immediately rush in to copy successful products and undercut prices. An Economic Moat is the structural barrier that protects a company's profits from rivals over 10+ years.",
            "Moats come in five main forms in India: (1) Brand & Distribution (Asian Paints' 70,000+ dealer tinting machines), (2) Network Effects & Switching Costs (CDSL/NSDL depositories, NSE), (3) Cost Advantage / Scale (DMart's everyday low cost), (4) Regulatory / Licensing Barriers (HAL, BEL in Defence), and (5) Proprietary IP / Patents.",
            "If a company has no moat, high margins today will attract competition tomorrow.",
          ],
          deeper: {
            more: [
              "The ultimate financial fingerprint of a moat is ROCE > 20% sustained over an entire 7–10 year economic cycle.",
            ],
          },
          key: "A moat is a structural barrier that protects returns on capital over decades.",
          reveal: "You separated true structural moats from commoditised businesses.",
          game: {
            type: "tap-select",
            goal: "Tap the 2 companies with genuine long-term structural moats.",
            hints: ["Look for network effects, regulatory barriers, or deep distribution."],
            params: {
              prompt: "Select the 2 businesses with durable economic moats:",
              requiredCount: 2,
              items: [
                {
                  id: "cdsl",
                  title: "CDSL (Depository Duopoly)",
                  metric: "58% OPM",
                  tag: "Network + Regulatory",
                  detail: "Regulated duopoly holding demat accounts for crores of investors.",
                  isTarget: true,
                  reason: "High switching costs + regulatory barrier create a near-unbreakable moat.",
                },
                {
                  id: "steel",
                  title: "Generic Steel Mill",
                  metric: "Cyclical",
                  tag: "Price Taker",
                  detail: "Sells undifferentiated rebar where global steel prices dictate margins.",
                  isTarget: false,
                  reason: "No pricing power — profits collapse when global commodity prices fall.",
                },
                {
                  id: "paints",
                  title: "Asian Paints",
                  metric: "70,000+ Dealers",
                  tag: "Distribution + Brand",
                  detail: "Direct-to-dealer tinting machines and supply chain built over decades.",
                  isTarget: true,
                  reason: "Massive distribution + consumer brand pull creates strong pricing power.",
                },
                {
                  id: "cafe",
                  title: "Unbranded Local Chain",
                  metric: "Low Barrier",
                  tag: "Easy to Copy",
                  detail: "Growing fast this year, but any rival can open next door.",
                  isTarget: false,
                  reason: "Low entry barriers mean competitors will quickly copy the concept.",
                },
              ],
            },
          },
        },
        {
          id: "m2-scalable",
          title: "Identifying Scalable Businesses",
          body: [
            "A scalable business can grow revenue 3×–5× without needing 3× more capital, factories, or debt. Asset-light software platforms, franchises, and high-turn retail formats (like Trent's Zudio) generate enough cash from existing stores to fund new stores.",
            "In contrast, capital-heavy businesses must constantly borrow or issue new shares to build expensive plants just to grow 15%.",
          ],
          deeper: {
            more: [
              "Look at Incremental ROCE: (Change in EBIT) ÷ (Change in Capital Employed). If it's above 25%, growth is creating massive shareholder value.",
            ],
          },
          key: "High incremental ROCE lets a scalable business self-fund its growth.",
          reveal: "You saw why asset-light scalability compounds faster without piling on debt.",
          game: {
            type: "slider-explore",
            goal: "Scale Store Count to 300+ while keeping Capex per Store low to achieve 30%+ ROCE.",
            hints: ["Lower Capex per Store or raise Profit per Store to lift ROCE above 30%."],
            params: {
              sliders: [
                { id: "stores", label: "Total Stores", min: 50, max: 400, step: 25, start: 100, format: "num" },
                { id: "profit", label: "Profit / Store (Cr)", min: 0.5, max: 3, step: 0.25, start: 1, format: "cr" },
                { id: "capex", label: "Capex / Store (Cr)", min: 2, max: 10, step: 0.5, start: 6, format: "cr" },
              ],
              outputs: [
                { id: "ebit", label: "Total Profit", format: "cr", tone: "brand", compute: (v) => v.stores * v.profit },
                { id: "roce", label: "Store ROCE %", format: "pct1", tone: "brand", compute: (v) => (v.profit / v.capex) * 100 },
              ],
              equation: ["Profit / Store", "÷", "Capex / Store", "=", "Store ROCE %"],
              goals: [
                { id: "g1", text: "Reach **₹300 Cr+** Total Profit", outputId: "ebit", op: ">=", target: 300 },
                { id: "g2", text: "Achieve **30%+ Store ROCE**", outputId: "roce", op: ">=", target: 30 },
              ],
            },
          },
        },
      ],
    },
    {
      title: "Cyclicality & Emerging Indian Industries",
      cards: [
        {
          id: "m2-cyclical-emerging",
          title: "Cyclical vs Non-Cyclical & Emerging Indian Sectors",
          body: [
            "Cyclical businesses (Metals, Cement, Autos, Real Estate, Airlines) rise and fall sharply with interest rates, credit cycles, and global commodity prices. Non-cyclical / Defensive businesses (FMCG, Hospitals, Basic Pharma) sell everyday necessities regardless of whether GDP is booming or slowing.",
            "At the same time, look for Emerging Industries in India benefiting from multi-decade structural shifts: Defence indigenisation, Electronics Manufacturing (EMS), EVs, Renewable Energy, and Specialty Chemicals (China+1).",
          ],
          deeper: {
            more: [
              "Beginners often buy cyclical stocks after 2 years of booming profits (when P/E looks deceptively low) right before the cycle turns down.",
            ],
          },
          key: "Never confuse a cyclical boom at the top of a cycle with a steady non-cyclical compounder.",
          reveal: "You classified Indian sectors by cyclicality accurately.",
          game: {
            type: "swipe-deck",
            goal: "Swipe through 4 Indian companies and classify each as Cyclical or Non-Cyclical.",
            hints: ["Metals & Autos swing with economic cycles; Toothpaste & Medicines sell steadily."],
            params: {
              prompt: "Swipe left for Cyclical, right for Non-Cyclical:",
              leftLabel: "Cyclical",
              rightLabel: "Non-Cyclical",
              cards: [
                {
                  id: "metals",
                  title: "Tata Steel",
                  tag: "Metals",
                  detail: "Profits surge when global steel prices boom and dip in slowdowns.",
                  answer: "left",
                  explain: "Metals are classic cyclicals tied to global commodity prices.",
                },
                {
                  id: "fmcg",
                  title: "Hindustan Unilever",
                  tag: "FMCG",
                  detail: "Soap, tea, and detergent sell steadily in booms and recessions.",
                  answer: "right",
                  explain: "FMCG staples have steady, non-cyclical everyday demand.",
                },
                {
                  id: "auto",
                  title: "Tata Motors",
                  tag: "Automobiles",
                  detail: "Vehicle demand swings with interest rates and economic growth.",
                  answer: "left",
                  explain: "Automobiles are discretionary big-ticket purchases — cyclical.",
                },
                {
                  id: "pharma",
                  title: "Sun Pharma",
                  tag: "Healthcare",
                  detail: "Chronic medicines remain essential regardless of GDP growth.",
                  answer: "right",
                  explain: "Healthcare and chronic pharma are defensive non-cyclicals.",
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
      q: "Which of the following is the strongest financial proof of an economic moat?",
      options: ["High share price", "Sustained ROCE > 20% over 10+ years", "Frequent stock splits"],
      a: 1,
      explain: "Sustained high ROCE proves competitors cannot easily undercut the company's profits.",
    },
    {
      q: "Which of these is a B2B business relying heavily on order books and contracts?",
      options: ["Trent (Zudio)", "Bharat Electronics (BEL)", "Asian Paints"],
      a: 1,
      explain: "BEL supplies defence electronics primarily to government/defence clients via multi-year order books.",
    },
  ],
};
