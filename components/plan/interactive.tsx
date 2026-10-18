"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import type {
  DaysSection,
  RoiSection,
  ScorecardSection,
  TrackerSection,
} from "@/lib/plans/types";

// ============================================================
// Small client widgets used by the plan sections. One file on purpose —
// none of these is big enough to deserve its own.
// ============================================================

/** Fades content in once it scrolls into view. Reuses the .pop-in keyframe. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    let delivered = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        delivered = true;
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    // Safety net: if the observer never delivers (throttled renderer, odd browser),
    // show the content instead of leaving the page blank. This page IS the deliverable.
    const t = setTimeout(() => {
      if (!delivered) setShown(true);
    }, 1000);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${shown ? "pop-in" : "opacity-0"} ${className}`}
      style={shown && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Copy-to-clipboard button. `text` is copied verbatim. */
export function CopyButton({
  text,
  label,
  done,
  className = "",
}: {
  text: string;
  label: string;
  done: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        let ok = false;
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          // Insecure origin or denied — try the legacy path rather than leaving a
          // dead button on a page whose whole value is copyable scripts.
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.cssText = "position:fixed;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          try {
            ok = document.execCommand("copy");
          } catch {
            ok = false;
          }
          ta.remove();
        }
        if (ok) setCopied(true);
      }}
      className={`btn-lift inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-700 ring-2 transition-colors ${
        copied
          ? "bg-orange text-white ring-orange"
          : "bg-white text-ink ring-ink/15 hover:ring-orange/60"
      } ${className}`}
    >
      <Icon name={copied ? "check" : "copy"} size={16} />
      {copied ? done : label}
    </button>
  );
}

/** A mono block of copyable text (prompts, scripts, templates). */
export function CopyBlock({
  title,
  text,
  copyLabel,
  copiedLabel,
  tone = "dark",
}: {
  title?: string;
  text: string;
  copyLabel: string;
  copiedLabel: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`overflow-hidden rounded-2xl ring-2 ${
        dark ? "bg-ink ring-ink" : "bg-white ring-ink/12"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 ${
          dark ? "border-b border-white/10" : "border-b border-ink/8 bg-cream/60"
        }`}
      >
        <span
          className={`font-mono-tech text-xs uppercase tracking-[0.14em] ${
            dark ? "text-white/55" : "text-ink/50"
          }`}
        >
          {title}
        </span>
        <CopyButton text={text} label={copyLabel} done={copiedLabel} />
      </div>
      <pre
        dir="auto"
        className={`overflow-x-auto whitespace-pre-wrap px-4 py-4 text-[0.8rem] leading-relaxed sm:text-sm simple:text-sm simple:sm:text-base ${
          dark ? "text-white/85" : "text-foreground/85"
        }`}
      >
        {text}
      </pre>
    </div>
  );
}

const TONE_STYLES = {
  good: "bg-emerald-50 text-emerald-900 ring-emerald-500/40",
  mid: "bg-amber-50 text-amber-900 ring-amber-500/40",
  bad: "bg-rose-50 text-rose-900 ring-rose-500/40",
} as const;

/** 02 — score six criteria 1–5, get a verdict. */
export function NicheScorecard({ s }: { s: ScorecardSection }) {
  const [scores, setScores] = useState<number[]>(() => s.criteria.map(() => 0));

  const total = scores.reduce((a, b) => a + b, 0);
  const complete = scores.every((v) => v > 0);
  const max = s.criteria.length * 5;
  const verdict = useMemo(
    () => [...s.verdicts].sort((a, b) => b.min - a.min).find((v) => total >= v.min),
    [s.verdicts, total]
  );

  return (
    <div className="rounded-3xl bg-card p-5 ring-2 ring-ink/10 sm:p-7">
      <ul className="flex flex-col gap-2">
        {s.criteria.map((c, i) => (
          <li
            key={c.q}
            className="flex flex-col gap-3 rounded-2xl px-3 py-3.5 transition-colors odd:bg-cream/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <p className="font-display font-700 simple:text-xl">
                <span className="font-mono-tech me-2 text-sm text-orange simple:text-xl">{i + 1}</span>
                {c.q}
              </p>
              {c.hint && <p className="mt-0.5 text-sm text-foreground/55">{c.hint}</p>}
            </div>
            <div className="flex shrink-0 justify-between gap-1.5 sm:justify-start" role="group" aria-label={c.q}>
              {[1, 2, 3, 4, 5].map((n) => {
                const active = scores[i] === n;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${c.q} — ${n}`}
                    onClick={() =>
                      setScores((prev) => prev.map((v, j) => (j === i ? (v === n ? 0 : n) : v)))
                    }
                    className={`h-11 w-11 rounded-xl font-mono-tech text-base font-700 ring-2 transition-all sm:h-9 sm:w-9 sm:text-sm ${
                      active
                        ? "scale-105 bg-orange text-white ring-orange"
                        : "bg-white text-ink/50 ring-ink/12 hover:ring-orange/50"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-center gap-4 border-t border-ink/8 pt-6 sm:flex-row sm:justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-mono-tech text-sm uppercase tracking-[0.14em] text-foreground/50">
            {s.totalLabel}
          </span>
          <span className="font-display text-4xl font-800 tabular-nums text-orange">{total}</span>
          <span className="font-display text-xl font-700 text-ink/25">/ {max}</span>
        </div>

        {/* live region so the verdict is announced, not just seen */}
        <p
          aria-live="polite"
          className={`rounded-2xl px-4 py-2.5 text-center text-sm font-700 ring-2 transition-colors sm:text-start simple:text-base ${
            complete && verdict
              ? TONE_STYLES[verdict.tone]
              : "bg-cream text-foreground/50 ring-ink/10"
          }`}
        >
          {complete && verdict ? verdict.label : s.emptyHint}
        </p>
      </div>
    </div>
  );
}

/** 05 — quota tiles + an empty tracker the reader can download. */
export function ProspectTracker({ s }: { s: TrackerSection }) {
  const total = s.quotas.reduce((a, q) => a + q.count, 0);

  const download = () => {
    // Header-only template — this is a sheet to fill in, not data.
    const csv = "﻿" + s.columns.join(",") + "\n";
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = s.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {s.quotas.map((q) => (
          <div
            key={q.source}
            className="rounded-2xl bg-card p-4 text-center ring-2 ring-ink/10 transition-all hover:-translate-y-1 hover:ring-orange/40"
          >
            <div className="font-display text-4xl font-800 text-orange">{q.count}</div>
            <div className="mt-1 text-sm font-700 text-foreground/60 simple:text-base">{q.source}</div>
          </div>
        ))}
        <div className="rounded-2xl bg-ink p-4 text-center text-white">
          <div className="font-display text-4xl font-800">{total}</div>
          <div className="mt-1 text-sm font-700 text-white/60">{s.totalLabel}</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-card ring-2 ring-ink/10">
        <div className="overflow-x-auto simple:hidden">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead>
              <tr className="border-b-2 border-ink/10 bg-cream/70">
                {s.columns.map((c) => (
                  <th
                    key={c}
                    className="font-mono-tech px-4 py-3 text-start text-xs font-700 uppercase tracking-[0.1em] text-ink/60"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2].map((r) => (
                <tr key={r} className="border-b border-ink/6 last:border-0">
                  {s.columns.map((c) => (
                    <td key={c} className="px-4 py-3.5">
                      <span className="block h-2 w-full max-w-[7rem] rounded-full bg-ink/6" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 bg-cream/50 px-4 py-3 simple:border-0 simple:p-5">
          <p className="text-sm text-foreground/55 simple:text-lg simple:text-foreground/85">{s.note}</p>
          <button
            type="button"
            onClick={download}
            className="btn-lift inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-700 text-white hover:bg-orange"
          >
            <Icon name="download" size={16} />
            {s.downloadLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/** 07 — a 7-day checklist. Not persisted; it's a nudge, not a tracker. */
export function DayChecklist({ s }: { s: DaysSection }) {
  const [done, setDone] = useState<boolean[]>(() => s.days.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2.5">
        {s.days.map((d, i) => {
          const isDone = done[i];
          return (
            <li key={d.day}>
              <button
                type="button"
                aria-pressed={isDone}
                onClick={() => setDone((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                className={`flex w-full items-center gap-2.5 rounded-2xl bg-card px-3 py-3.5 text-start ring-2 transition-all hover:-translate-y-0.5 sm:gap-4 sm:px-4 ${
                  isDone ? "ring-orange/45" : "ring-ink/10 hover:ring-orange/30"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ring-2 transition-colors ${
                    isDone
                      ? "bg-orange text-white ring-orange"
                      : "bg-cream text-transparent ring-ink/12"
                  }`}
                >
                  <Icon name="check" size={16} />
                </span>
                <span className="font-mono-tech w-12 shrink-0 text-xs font-700 text-orange sm:w-16 sm:text-sm">
                  {d.day}
                </span>
                <span
                  className={`text-sm font-500 transition-colors sm:text-base simple:text-lg simple:sm:text-xl ${
                    isDone ? "text-foreground/40 line-through" : ""
                  }`}
                >
                  {d.task}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/8">
          <div
            className="h-full rounded-full bg-orange transition-[width] duration-300"
            style={{ width: `${(count / s.days.length) * 100}%` }}
          />
        </div>
        <span className="font-mono-tech shrink-0 text-sm font-700 text-foreground/55">
          {count}/{s.days.length} {s.progressLabel}
        </span>
      </div>
    </div>
  );
}

/** The ROI worksheet, live. Fill it in on a call and the numbers move. */
export function RoiCalculator({ s }: { s: RoiSection }) {
  const [v, setV] = useState({ volume: "", lossPct: "", value: "", improvePct: "", fee: "" });
  const n = (k: keyof typeof v) => {
    const x = parseFloat(v[k].replace(/,/g, ""));
    return Number.isFinite(x) ? x : 0;
  };

  const lostPerMonth = (n("volume") * n("lossPct")) / 100;
  const costMonth = lostPerMonth * n("value");
  const costYear = costMonth * 12;
  const recovered = (costYear * n("improvePct")) / 100;
  const ret = n("fee") > 0 ? recovered / n("fee") : 0;

  // The multiple is the point of the whole worksheet — everything else feeds it.
  const ready = n("volume") > 0 && n("lossPct") > 0 && n("value") > 0 && n("improvePct") > 0 && n("fee") > 0;
  const verdict = useMemo(
    () => [...s.verdicts].sort((a, b) => b.min - a.min).find((x) => ret >= x.min),
    [s.verdicts, ret]
  );

  const fmt = (x: number) =>
    x >= 1000 ? Math.round(x).toLocaleString("en-US") : (Math.round(x * 10) / 10).toString();

  const inputs = [
    { key: "volume", label: s.fields.volume, suffix: "" },
    { key: "lossPct", label: s.fields.lossPct, suffix: "%" },
    { key: "value", label: s.fields.value, suffix: s.currency },
    { key: "improvePct", label: s.fields.improvePct, suffix: "%" },
    { key: "fee", label: s.fields.fee, suffix: s.currency },
  ] as const;

  const rows = [
    { label: s.results.lostPerMonth, val: fmt(lostPerMonth), unit: "" },
    { label: s.results.costMonth, val: fmt(costMonth), unit: s.currency },
    { label: s.results.costYear, val: fmt(costYear), unit: s.currency, strong: true },
    { label: s.results.recovered, val: fmt(recovered), unit: s.currency },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-3xl bg-card p-5 ring-2 ring-ink/10 sm:p-6">
        <div className="flex flex-col gap-3.5">
          {inputs.map((f) => (
            <label key={f.key} className="flex flex-col gap-1.5">
              <span className="text-sm font-700 text-foreground/75 simple:text-base simple:text-foreground/90">{f.label}</span>
              <span className="relative flex items-center">
                <input
                  inputMode="decimal"
                  value={v[f.key]}
                  onChange={(e) =>
                    setV((prev) => ({ ...prev, [f.key]: e.target.value.replace(/[^\d.,]/g, "") }))
                  }
                  placeholder="0"
                  className="h-12 w-full rounded-xl bg-cream px-4 font-mono-tech text-base ring-2 ring-ink/12 outline-none transition-colors focus:ring-orange/60"
                />
                {f.suffix && (
                  <span className="font-mono-tech pointer-events-none absolute end-4 text-sm text-ink/40">
                    {f.suffix}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-ink p-5 text-white sm:p-6">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
        <div className="relative flex h-full flex-col">
          <dl className="flex flex-col gap-2.5">
            {rows.map((r) => (
              <div
                key={r.label}
                className={`flex items-baseline justify-between gap-3 rounded-xl px-3 py-2.5 ${
                  r.strong ? "bg-white/10" : ""
                }`}
              >
                <dt className="text-sm text-white/65 simple:text-base simple:text-white/80">{r.label}</dt>
                <dd className="font-mono-tech shrink-0 text-lg font-700 tabular-nums">
                  {r.val}
                  {r.unit && <span className="ms-1 text-xs text-white/45">{r.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto pt-5">
            <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-4">
              <span className="text-sm font-700 text-white/70 simple:text-lg">{s.results.ret}</span>
              <span className="font-display text-4xl font-800 tabular-nums text-orange">
                {ready ? `${fmt(ret)}x` : "—"}
              </span>
            </div>
            <p
              aria-live="polite"
              className={`mt-3 rounded-xl px-3.5 py-2.5 text-sm font-700 ring-1 ${
                ready && verdict
                  ? verdict.tone === "good"
                    ? "bg-emerald-500/15 text-emerald-200 ring-emerald-400/30"
                    : verdict.tone === "mid"
                      ? "bg-amber-500/15 text-amber-200 ring-amber-400/30"
                      : "bg-rose-500/15 text-rose-200 ring-rose-400/30"
                  : "bg-white/5 text-white/45 ring-white/10"
              }`}
            >
              {ready && verdict ? verdict.label : s.emptyHint}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
