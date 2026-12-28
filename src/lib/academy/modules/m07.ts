import { ModuleClass } from "../types";

export const MODULE_7: ModuleClass = {
  n: 7,
  level: 3,
  levelLabel: "Advanced",
  title: "Finding Emerging Growth Companies",
  short: "Emerging Growth",
  blurb: "Early-stage growth, earnings acceleration, margin expansion, capacity/CWIP, order books, exports, PLI & small-cap compounders.",
  topicsCount: 16,
  syllabusTopics: [
    "Early-stage growth companies",
    "Pre-acceleration signals",
    "Revenue growth acceleration",
    "Profit growth acceleration",
    "Margin expansion",
    "Capacity expansion & new plants",
    "Order book analysis",
    "New product launches",
    "New market entry",
    "Export growth opportunities",
    "Import substitution",
    "Government policy beneficiaries",
    "PLI scheme beneficiaries",
    "Emerging sector opportunities",
    "Small-cap & micro-cap growth",
    "Identifying potential compounders",
  ],
  practical: "Identify 10 emerging Indian companies using capacity expansion, order-book & PLI disclosures.",
  points: [
    "Biggest multibaggers come from the Twin Engine: Revenue Acceleration + Margin Expansion happening together.",
    "Capital Work-in-Progress (CWIP) and Order Book-to-Sales ratio reveal future revenue 12–24 months before it hits the P&L.",
    "India's PLI schemes, import substitution, and global export shifts (China+1) create multi-year small/mid-cap runways.",
  ],
  cheatSheet: {
    formulas: [
      { name: "Order Book Visibility", expr: "Current Order Book ÷ Annual Revenue", note: "2×–4× gives multi-year revenue visibility" },
      { name: "CWIP Signal", expr: "Capital Work-in-Progress (Balance Sheet)", note: "New plant being built before revenue shows up in P&L" },
    ],
    checklist: [
      "Check if CWIP is jumping — capacity expansion precedes revenue growth by 12–18 months.",
      "Verify whether new product launches or export mixes carry higher gross margins.",
    ],
  },
  lessons: [
    {
      title: "Earnings Acceleration & Capacity Expansion (CWIP)",
      cards: [
        {
          id: "m7-earnings-accel",
          title: "Revenue Acceleration, Margin Expansion & CWIP",
          body: [
            "The biggest stock market winners rarely come from steady 10% growers — they come from Earnings Acceleration, where Revenue growth AND Operating Margin expansion happen simultaneously.",
            "How do you spot this *before* the P&L explodes? Look at the Balance Sheet's Capital Work-in-Progress (CWIP): when CWIP jumps and converts into Fixed Assets (a new factory or plant), capacity is about to come online. Pair that with a growing Order Book (e.g., 2.5×–4× annual sales) and you can see revenue acceleration 12–18 months early.",
          ],
          deeper: {
            more: [
              "When a new plant first starts, depreciation rises slightly before revenue ramps up — patient researchers who read capacity-utilisation updates in concalls catch the inflection right before profits surge.",
            ],
          },
          key: "Early discovery means spotting capacity (CWIP) and margin inflection before consensus notices.",
          reveal: "You predicted the double-engine effect — earnings acceleration plus P/E re-rating.",
          game: {
            type: "market-sim-chart",
            goal: "Click Play through Q1–Q4 and watch CWIP + margin expansion drive earnings acceleration.",
            hints: ["Click the blue Play button for each quarter, then hover the chart to inspect any point."],
            params: {
              symbol: "ZENITH PRECISION",
              subtitle: "Mid-cap · CWIP Ramp-up",
              mainLabel: "Share Price",
              subLabel: "Operating Margin (OPM)",
              mainPrefix: "₹",
              subPrefix: "",
              subSuffix: "%",
              yMin: 180,
              yMax: 460,
              entryPrice: 210,
              leftCardTitle: "Zenith Share Price",
              rightCardTitle: "OPM % (Margin)",
              beats: [
                {
                  stepLabel: "Q1 FY25",
                  buttonLabel: "Play Q1 FY25",
                  doneText: "₹350 Cr plant (CWIP) is nearly ready; OPM is steady at 13%.",
                  nextPrompt: "Step 1: Watch Q1 as the new plant finishes construction.",
                  ticks: [
                    [210, 13.0], [212, 13.1], [215, 13.0], [214, 13.2], [218, 13.3], [220, 13.4], [224, 13.5], [225, 13.6],
                  ],
                },
                {
                  stepLabel: "Q2 FY25",
                  buttonLabel: "Play Q2 (Plant Live)",
                  doneText: "New plant commissioned! Export trial orders approved.",
                  nextPrompt: "Now play Q2 as the new capacity comes online.",
                  ticks: [
                    [228, 13.8], [234, 14.1], [240, 14.5], [246, 14.8], [252, 15.1], [258, 15.3], [264, 15.6], [268, 15.8],
                  ],
                },
                {
                  stepLabel: "Q3 FY25",
                  buttonLabel: "Play Q3 (Operating Leverage)",
                  doneText: "Utilisation hits 75% and exports lift OPM to 18.4%!",
                  nextPrompt: "Now watch operating leverage kick in during Q3.",
                  ticks: [
                    [272, 16.0], [284, 16.4], [296, 16.9], [310, 17.3], [322, 17.8], [335, 18.0], [344, 18.3], [352, 18.4],
                  ],
                },
                {
                  stepLabel: "Q4 FY25",
                  buttonLabel: "Play Q4 (Re-rating)",
                  doneText: "PAT doubled YoY; Mutual Funds initiate coverage and P/E re-rates!",
                  nextPrompt: "Final quarter: watch the Twin Engine re-rating.",
                  ticks: [
                    [358, 18.6], [372, 19.0], [386, 19.5], [398, 20.0], [412, 20.3], [425, 20.7], [434, 21.0], [442, 21.2],
                  ],
                },
              ],
            },
          },
        },
        {
          id: "m7-operating-leverage-sim",
          title: "New Products, Exports & Operating Leverage",
          body: [
            "Entering new export markets, launching higher-margin value-added products, or ramping up utilisation at a newly commissioned plant creates powerful Operating Leverage.",
            "Because fixed costs (factory depreciation, core staff) are already paid for, each additional ₹100 of export or new-product revenue drops a much larger share straight into Net Profit.",
          ],
          deeper: {
            more: [
              "Track gross margin and export revenue % in investor presentations every quarter — a steady shift toward higher-margin exports is a classic compounder signal.",
            ],
          },
          key: "Operating leverage turns 25% sales growth into 50%+ profit growth.",
          reveal: "You tuned export mix and capacity utilisation to trigger earnings acceleration.",
          game: {
            type: "slider-explore",
            goal: "Lift Net Profit above ₹120 Cr by raising Plant Utilisation and Export Margin %.",
            hints: ["Raise Utilisation above 80% and Export Margin above 22%."],
            params: {
              sliders: [
                { id: "util", label: "Plant Utilisation %", min: 40, max: 95, step: 5, start: 55, format: "pct" },
                { id: "margin", label: "Blended Margin %", min: 10, max: 28, step: 2, start: 14, format: "pct" },
              ],
              outputs: [
                { id: "pat", label: "Projected Annual Profit", format: "cr", tone: "brand", compute: (v) => (700 * (v.util / 100) * v.margin) / 100 },
              ],
              equation: ["Capacity (₹700 Cr)", "×", "Utilisation %", "×", "Margin %"],
              goals: [
                { id: "p120", text: "Reach **₹120 Cr+** Annual Profit", outputId: "pat", op: ">=", target: 120 },
              ],
            },
          },
        },
      ],
    },
    {
      title: "PLI, Import Substitution & Small-Cap Compounders",
      cards: [
        {
          id: "m7-pli-runway",
          title: "PLI Schemes, Import Substitution & Policy Tailwinds",
          body: [
            "India's growth story has created multi-year policy and structural tailwinds: Production Linked Incentive (PLI) schemes (electronics, pharma APIs, solar, autos), Defence indigenisation, and Import Substitution (making locally what India previously imported).",
            "Distinguish these durable 5–10 year runways from temporary one-off profit spikes like selling a piece of land or receiving a one-time tax refund.",
          ],
          deeper: {
            more: [
              "In small-caps and micro-caps, always verify that policy tailwinds are backed by real orders, clean cash flow, and capable promoters — not just press releases.",
            ],
          },
          key: "Durable policy + export competitiveness beats one-quarter windfalls.",
          reveal: "You separated multi-year structural tailwinds from temporary one-off spikes.",
          game: {
            type: "sort-match",
            goal: "Sort these growth catalysts into Structural Runway vs One-Time Spike.",
            hints: ["Multi-year defence/PLI contracts build compounding; one-time asset sales don't repeat."],
            params: {
              prompt: "Classify each growth driver:",
              buckets: [
                { id: "struct", label: "Structural Runway", desc: "Multi-year compounding" },
                { id: "oneoff", label: "One-Time Spike", desc: "Non-recurring boost" },
              ],
              items: [
                { id: "g1", label: "5-year Defence indigenisation order book", bucket: "struct" },
                { id: "g2", label: "One-time profit from selling surplus land", bucket: "oneoff" },
                { id: "g3", label: "PLI-backed export capacity for global OEMs", bucket: "struct" },
                { id: "g4", label: "Temporary tax refund boosting Q2 PAT", bucket: "oneoff" },
              ],
            },
          },
        },
      ],
    },
  ],
  quiz: [
    {
      q: "Where on the Balance Sheet do you spot a new factory being built BEFORE its revenue hits the P&L?",
      options: ["Dividend Payable", "Capital Work-in-Progress (CWIP)", "Trade Payables"],
      a: 1,
      explain: "CWIP tracks factories and machinery under construction before they are commissioned.",
    },
    {
      q: "What creates 'earnings acceleration' in emerging growth companies?",
      options: ["Revenue growth + Operating Margin expansion together", "Increasing share count via dilution", "Cutting R&D to zero"],
      a: 0,
      explain: "Twin engines of sales growth and margin expansion multiply bottom-line profit.",
    },
  ],
};
