export type GameType =
  | "slider-explore"
  | "statement-lab"
  | "screener-lab"
  | "tap-select"
  | "sort-match"
  | "predict-reveal"
  | "valuation-lab"
  | "portfolio-lab"
  | "timeline-replay"
  | "balance-scale"
  | "order-sequence"
  | "quote-inspector"
  | "swipe-deck"
  | "fill-blank"
  | "pair-match"
  | "blitz-tf"
  | "market-sim-chart";

export interface SliderConfig {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  start: number;
  unit?: string;
  prefix?: string;
  format?: "inr" | "cr" | "pct" | "pct1" | "num" | "x";
}

export interface OutputConfig {
  id: string;
  label: string;
  format?: "inr" | "cr" | "pct" | "pct1" | "num" | "x";
  tone?: "brand" | "warn" | "danger" | "neutral";
  compute: (vals: Record<string, number>) => number;
}

export interface SliderGoal {
  id: string;
  text: string;
  outputId: string;
  op: ">=" | "<=" | "==";
  target: number;
  tol?: number;
}

export interface SliderExploreParams {
  sliders: SliderConfig[];
  outputs: OutputConfig[];
  equation?: string[];
  goals: SliderGoal[];
}

export interface StatementRow {
  label: string;
  values: (number | string)[];
  highlight?: boolean;
  flag?: "good" | "warn" | "bad";
  note?: string;
}

export interface StatementLabParams {
  company: string;
  subtitle: string;
  columns: string[];
  rows: StatementRow[];
  question: string;
  options: { id: string; label: string; correct: boolean; feedback: string }[];
}

export interface ScreenerStock {
  symbol: string;
  name: string;
  sector: string;
  mcapCr: number;
  roce: number;
  roe: number;
  salesGrowth5Y: number;
  profitGrowth5Y: number;
  debtToEquity: number;
  promoterPct: number;
  opmPct: number;
  cfoToPat: number;
  pe: number;
  peg: number;
}

export interface ScreenerFilterSpec {
  id: keyof Pick<
    ScreenerStock,
    "roce" | "salesGrowth5Y" | "debtToEquity" | "promoterPct" | "cfoToPat" | "pe" | "opmPct"
  >;
  label: string;
  op: ">=" | "<=";
  min: number;
  max: number;
  step: number;
  start: number;
  unit: string;
}

export interface ScreenerLabParams {
  prompt: string;
  filters: ScreenerFilterSpec[];
  targetSymbols: string[];
  goalText: string;
}

export interface TapSelectItem {
  id: string;
  title: string;
  metric?: string;
  tag?: string;
  detail: string;
  isTarget: boolean;
  reason: string;
}

export interface TapSelectParams {
  prompt: string;
  items: TapSelectItem[];
  requiredCount?: number;
}

export interface SortMatchItem {
  id: string;
  label: string;
  hint?: string;
  bucket: string;
}

export interface SortMatchParams {
  prompt: string;
  buckets: { id: string; label: string; desc?: string }[];
  items: SortMatchItem[];
}

export interface PredictRevealParams {
  scenario: string;
  metrics: { label: string; value: string; tone?: "good" | "warn" | "bad" }[];
  question: string;
  choices: { id: string; label: string; correct: boolean; outcome: string }[];
}

export interface ValuationLabParams {
  company: string;
  currentPrice: number;
  eps: number;
  growthStart: number;
  peExitStart: number;
  discountRate: number;
  years: number;
  goalText: string;
  targetMosPct: number;
}

export interface PortfolioStock {
  symbol: string;
  name: string;
  sector: string;
  roce: number;
  pe: number;
  risk: "Low" | "Medium" | "High";
  startPct: number;
}

export interface PortfolioLabParams {
  capitalInr: number;
  stocks: PortfolioStock[];
  maxSinglePct: number;
  maxSectorPct: number;
  goalText: string;
}

export interface TimelineBeat {
  label: string;
  headline: string;
  revenueCr: number;
  opmPct: number;
  price: number;
  note: string;
}

export interface TimelineReplayParams {
  company: string;
  beats: TimelineBeat[];
  question: string;
  choices: { id: string; label: string; correct: boolean; feedback: string }[];
}

export interface ScaleFactor {
  id: string;
  label: string;
  side: "bull" | "bear";
  weight: number;
  detail: string;
}

export interface BalanceScaleParams {
  prompt: string;
  targetSide: "bull" | "bear";
  factors: ScaleFactor[];
}

export interface OrderSequenceParams {
  prompt: string;
  steps: { id: string; label: string; hint?: string }[];
}

export interface QuoteHotspot {
  id: string;
  label: string;
  value: string;
  sub?: string;
  isTarget: boolean;
  clue: string;
}

export interface QuoteInspectorParams {
  symbol: string;
  company: string;
  sector: string;
  prompt: string;
  requiredCount: number;
  hotspots: QuoteHotspot[];
}

export interface SwipeCardItem {
  id: string;
  title: string;
  detail: string;
  tag?: string;
  answer: "left" | "right";
  explain: string;
}

export interface SwipeDeckParams {
  prompt: string;
  leftLabel: string;
  rightLabel: string;
  cards: SwipeCardItem[];
}

export interface FillBlankParams {
  prompt: string;
  /** Segments: string = static text, { blankId: string, answer: string } = blank slot */
  segments: (string | { blankId: string; answer: string })[];
  bank: string[];
}

export interface PairMatchParams {
  prompt: string;
  pairs: { id: string; left: string; right: string }[];
}

export interface BlitzTfParams {
  prompt: string;
  items: { id: string; statement: string; isTrue: boolean; explain: string }[];
}

export interface SimBeat {
  stepLabel: string;
  buttonLabel: string;
  doneText: string;
  nextPrompt: string;
  callout?: string;
  /** Series of [mainValue, subValue] ticks for smooth animated drawing */
  ticks: [number, number][];
}

export interface MarketSimChartParams {
  symbol: string;
  subtitle: string;
  mainLabel: string;
  subLabel: string;
  mainPrefix?: string;
  subPrefix?: string;
  subSuffix?: string;
  yMin: number;
  yMax: number;
  entryPrice: number;
  leftCardTitle: string;
  rightCardTitle: string;
  beats: SimBeat[];
}

export type GameSpec =
  | { type: "slider-explore"; goal: string; hints: string[]; params: SliderExploreParams }
  | { type: "statement-lab"; goal: string; hints: string[]; params: StatementLabParams }
  | { type: "screener-lab"; goal: string; hints: string[]; params: ScreenerLabParams }
  | { type: "tap-select"; goal: string; hints: string[]; params: TapSelectParams }
  | { type: "sort-match"; goal: string; hints: string[]; params: SortMatchParams }
  | { type: "predict-reveal"; goal: string; hints: string[]; params: PredictRevealParams }
  | { type: "valuation-lab"; goal: string; hints: string[]; params: ValuationLabParams }
  | { type: "portfolio-lab"; goal: string; hints: string[]; params: PortfolioLabParams }
  | { type: "timeline-replay"; goal: string; hints: string[]; params: TimelineReplayParams }
  | { type: "balance-scale"; goal: string; hints: string[]; params: BalanceScaleParams }
  | { type: "order-sequence"; goal: string; hints: string[]; params: OrderSequenceParams }
  | { type: "quote-inspector"; goal: string; hints: string[]; params: QuoteInspectorParams }
  | { type: "swipe-deck"; goal: string; hints: string[]; params: SwipeDeckParams }
  | { type: "fill-blank"; goal: string; hints: string[]; params: FillBlankParams }
  | { type: "pair-match"; goal: string; hints: string[]; params: PairMatchParams }
  | { type: "blitz-tf"; goal: string; hints: string[]; params: BlitzTfParams }
  | { type: "market-sim-chart"; goal: string; hints: string[]; params: MarketSimChartParams };

export interface Card {
  id: string;
  title: string;
  body: string[];
  key: string;
  reveal: string;
  game: GameSpec;
  deeper?: {
    more: string[];
    example?: {
      steps: string[];
      result: string;
    };
  };
}

export interface Lesson {
  title: string;
  cards: Card[];
}

export interface QuizQuestion {
  q: string;
  options: string[];
  a: number;
  explain: string;
}

export interface ModuleClass {
  n: number;
  level: 1 | 2 | 3 | 4;
  levelLabel: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  title: string;
  short: string;
  blurb: string;
  topicsCount: number;
  syllabusTopics?: string[];
  practical: string;
  points: string[];
  cheatSheet: {
    formulas: { name: string; expr: string; note: string }[];
    checklist: string[];
  };
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface GlossaryTerm {
  term: string;
  short: string;
  definition: string;
  example?: string;
  classNo: number;
}

export interface ProgressState {
  xp: number;
  cards: Record<string, 1>;
  lessons: Record<string, 1>;
  stars: Record<string, number>;
  seen: Record<number, number>;
  done: Record<number, number>;
  days: string[];
  last?: { c: number; i: number };
}

export interface PrefsState {
  large: boolean;
  focus: boolean;
  breaks: boolean;
  sound: boolean;
}
