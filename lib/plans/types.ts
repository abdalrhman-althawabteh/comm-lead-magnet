// ============================================================
// Plan pages — /plans/<slug>
// One plan per video. Each section is a discriminated union member so the
// renderer knows exactly what to draw. Add a `kind` when a future plan needs
// a shape none of these cover — don't turn this into a block editor.
// ============================================================

import type { IconKey } from "@/components/ui/Icons";

interface Base {
  num: string; // "01" … shown in the rail and beside the heading
  icon: IconKey;
  title: string;
  intro?: string;
}

/** 01 — pick what you sell: service types with buyer / problem / result / demo / pitch. */
export interface CardsSection extends Base {
  kind: "cards";
  /** buyer / result / pitch are optional — a card shows only the rows it has. */
  labels: { buyer?: string; problem: string; result?: string; demo: string; pitch?: string };
  cards: {
    title: string;
    buyer?: string;
    problem: string;
    result?: string;
    demo: string;
    pitch?: string;
  }[];
}

/** 02 — niche scorecard: 6 criteria scored 1–5, verdict from the total. */
export interface ScorecardSection extends Base {
  kind: "scorecard";
  criteria: { q: string; hint?: string }[];
  totalLabel: string;
  emptyHint: string;
  /** Checked high → low; first `min` the score reaches wins. */
  verdicts: { min: number; label: string; tone: "bad" | "mid" | "good" }[];
}

/** 03 — build the demo: the 48h rule, the Input→AI→Action→Result flow, a ready prompt. */
export interface FrameworkSection extends Base {
  kind: "framework";
  rule: { label: string; text: string };
  flow: string[];
  exampleLabel: string;
  example: string;
  promptLabel?: string;
  prompt?: string;
}

/** 04 — project → offer: the fill-in template plus a wrong/right pair. */
export interface TemplateSection extends Base {
  kind: "template";
  templateLabel: string;
  /** `[...]` slots are highlighted automatically by the renderer. */
  template: string;
  wrong: { label: string; text: string; why?: string };
  right: { label: string; text: string; why?: string };
  contrast?: { label: string; text: string }[];
  closing?: string;
}

/** 05 — first 50 prospects: source quotas + a downloadable tracker template. */
export interface TrackerSection extends Base {
  kind: "tracker";
  quotas: { source: string; count: number }[];
  totalLabel: string;
  columns: string[];
  downloadLabel: string;
  fileName: string;
  note: string;
}

/** 06 — the first message: an anti-example plus 3 copyable scripts. */
export interface ScriptsSection extends Base {
  kind: "scripts";
  anti: { label: string; text: string; why?: string };
  whyLabel: string;
  scripts: { label: string; body: string; why?: string }[];
}

/** 07 — the 7-day plan: a checkable day list. */
export interface DaysSection extends Base {
  kind: "days";
  days: { day: string; task: string }[];
  progressLabel: string;
  closing: string;
}

/** A sellable service, broken down the way a sales call actually goes. */
export interface ServiceSection extends Base {
  kind: "service";
  labels: {
    sellAs: string;
    buyers: string;
    problem: string;
    stats: string;
    build: string;
    pitch: string;
    discovery: string;
    pricing: string;
    kpi: string;
    objection: string;
    answer: string;
  };
  sellAs: string;
  buyers: string;
  buyersRule?: string;
  /** The pain in the owner's own words — rendered as a quote. */
  problem: string;
  stats: { value: string; text: string }[];
  statsNote?: string;
  build: string[];
  /** The words to say. Copyable. */
  pitch: string;
  discovery: string[];
  /** An optional "say this out loud" box — the line that separates you from everyone else. */
  callout?: { label: string; text: string };
  /** An optional secondary list, e.g. mistakes to avoid inside one service. */
  extraList?: { label: string; items: string[] };
  pricing: string;
  kpi: string;
  objection: { q: string; a: string };
}

/** Interactive ROI worksheet — the page filled in during a client call. */
export interface RoiSection extends Base {
  kind: "roi";
  fields: {
    volume: string;
    lossPct: string;
    value: string;
    improvePct: string;
    fee: string;
  };
  results: {
    lostPerMonth: string;
    costMonth: string;
    costYear: string;
    recovered: string;
    ret: string;
  };
  currency: string;
  emptyHint: string;
  /** Checked high → low against the return multiple. */
  verdicts: { min: number; label: string; tone: "bad" | "mid" | "good" }[];
  note?: string;
}

/** A plain numbered list of points — mistakes, rules, reminders. */
export interface PointsSection extends Base {
  kind: "points";
  points: { title: string; text: string }[];
  closing?: string;
}

/** The closing sell. */
export interface CtaSection extends Base {
  kind: "cta";
  body: string;
  bullets: string[];
  fit: { goodLabel: string; good: string; badLabel: string; bad: string };
  button: string;
  note: string;
}

export type PlanSection =
  | CardsSection
  | ServiceSection
  | RoiSection
  | PointsSection
  | ScorecardSection
  | FrameworkSection
  | TemplateSection
  | TrackerSection
  | ScriptsSection
  | DaysSection
  | CtaSection;

export interface PlanCopy {
  /** Used for <title>, OG and the /plans index card. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Hero headline; `titleMark` renders inside the orange marker box. */
  titlePre: string;
  titleMark: string;
  titlePost: string;
  subtitle: string;
  meta: string[]; // small pills under the hero, e.g. reading time
  /** Sticky header button — the page's only nav, and it points at the community. */
  navCta: string;
  /** Compact community strip shown right under the hero. */
  teaser: { text: string; points: string[]; button: string };
  footerCta: string;
  sections: PlanSection[];
}

export interface Plan {
  slug: string;
  /** Every CTA on the page points here. No link ever leaves for the marketing site. */
  communityUrl: string;
  /** "simple": bigger type, less chrome — see the `simple:` variant in globals.css. */
  look?: "simple";
  ar: PlanCopy;
  en: PlanCopy;
}
