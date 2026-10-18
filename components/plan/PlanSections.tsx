"use client";

import { Icon } from "@/components/ui/Icons";
import type { Lang } from "@/lib/content";
import type {
  CardsSection,
  CtaSection,
  FrameworkSection,
  PlanSection,
  PointsSection,
  ScriptsSection,
  ServiceSection,
  TemplateSection,
} from "@/lib/plans/types";
import {
  CopyBlock,
  CopyButton,
  DayChecklist,
  NicheScorecard,
  ProspectTracker,
  Reveal,
  RoiCalculator,
} from "./interactive";

// Button chrome only — plan content lives in lib/plans/.
const UI = {
  ar: { copy: "انسخ", copied: "تم النسخ" },
  en: { copy: "Copy", copied: "Copied" },
} as const;

// ============================================================
// One renderer per section `kind`.
// ============================================================

function SectionShell({
  s,
  children,
  tinted,
}: {
  s: PlanSection;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section
      id={`s${s.num}`}
      data-plan-section={s.num}
      className={`scroll-mt-28 py-12 sm:py-20 simple:py-16 simple:sm:py-24 ${tinted ? "bg-grid rounded-[2rem] sm:rounded-[2.5rem] simple:bg-white" : ""}`}
    >
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 border-b border-ink/10 pb-4 sm:mb-8 sm:gap-4 simple:border-0 simple:pb-0">
            <span className="simple:hidden grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-soft text-orange ring-1 ring-orange/20 sm:h-12 sm:w-12">
              <Icon name={s.icon} size={24} />
            </span>
            <span className="font-mono-tech shrink-0 rounded-xl bg-ink px-2 py-1 text-xs font-700 tabular-nums text-white simple:bg-orange simple:px-2.5 simple:text-lg">
              {s.num}
            </span>
            <h2 className="min-w-0 font-display text-2xl font-800 leading-tight tracking-tight sm:text-4xl simple:text-3xl simple:sm:text-5xl">
              {s.title}
            </h2>
          </div>
          {s.intro && (
            <p className="mb-7 text-[0.95rem] text-foreground/65 sm:mb-8 sm:text-lg simple:text-xl simple:leading-relaxed simple:text-foreground/80 simple:sm:text-2xl">
              {s.intro}
            </p>
          )}
        </Reveal>
        <Reveal delay={90}>{children}</Reveal>
      </div>
    </section>
  );
}

/** Splits "…[slot]…" into text and highlighted slot spans. */
function withSlots(text: string) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") ? (
      <span
        key={i}
        className="inline-block rounded-lg bg-orange/15 px-1.5 py-0.5 font-700 text-orange-deep"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function Cards({ s }: { s: CardsSection }) {
  const rows = (["buyer", "problem", "result", "demo", "pitch"] as const).filter((r) => s.labels[r]);
  return (
    <div className="grid gap-4 md:grid-cols-3 simple:md:grid-cols-1">
      {s.cards.map((c, i) => (
        <article
          key={c.title}
          className="flex flex-col rounded-3xl bg-card p-5 ring-2 ring-ink/10 transition-all hover:-translate-y-1.5 hover:ring-orange/40 hover:shadow-soft"
        >
          <div className="mb-4 flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-800 leading-snug simple:text-2xl">{c.title}</h3>
            <span className="font-mono-tech text-xs text-ink/25 simple:hidden">0{i + 1}</span>
          </div>
          <dl className="flex flex-col gap-3 text-sm simple:grid simple:gap-5 simple:text-lg simple:sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r}>
                <dt className="font-mono-tech mb-0.5 text-xs uppercase tracking-[0.1em] text-orange simple:text-sm simple:font-700">
                  {s.labels[r]}
                </dt>
                <dd className="text-foreground/70 simple:text-foreground/85">{c[r]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

function Framework({ s, lang }: { s: FrameworkSection; lang: Lang }) {
  return (
    <div className="flex flex-col gap-6">
      {/* 48-hour rule */}
      <div className="rounded-2xl bg-white p-5 shadow-hard ring-2 ring-ink sm:p-6">
        <span className="font-mono-tech text-xs font-700 uppercase tracking-[0.16em] text-orange">
          {s.rule.label}
        </span>
        <p className="mt-2 font-display text-lg font-700 leading-relaxed simple:text-xl simple:sm:text-2xl">{s.rule.text}</p>
      </div>

      {/* Input → AI → Action → Result */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-cream/70 px-4 py-5 ring-1 ring-ink/8">
        {s.flow.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <span className="font-mono-tech rounded-xl bg-white px-4 py-2.5 text-sm font-700 ring-2 ring-ink/12 simple:text-base">
              {step}
            </span>
            {i < s.flow.length - 1 && (
              <Icon name="arrow" size={16} className="text-orange rtl:-scale-x-100" />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-orange-soft p-5 ring-1 ring-orange/20">
        <span className="font-mono-tech text-xs font-700 uppercase tracking-[0.16em] text-orange-deep">
          {s.exampleLabel}
        </span>
        <p className="mt-2 text-foreground/80 simple:text-lg simple:leading-relaxed simple:text-foreground/90">{s.example}</p>
      </div>

      {s.prompt && (
        <CopyBlock
          title={s.promptLabel}
          text={s.prompt}
          copyLabel={UI[lang].copy}
          copiedLabel={UI[lang].copied}
        />
      )}
    </div>
  );
}

function Template({ s, lang }: { s: TemplateSection; lang: Lang }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
        <div className="relative">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white/50">
              {s.templateLabel}
            </span>
            <CopyButton text={s.template} label={UI[lang].copy} done={UI[lang].copied} />
          </div>
          <p className="font-display text-xl font-700 leading-relaxed sm:text-2xl simple:sm:text-3xl">
            {withSlots(s.template)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { d: s.wrong, ok: false },
          { d: s.right, ok: true },
        ].map(({ d, ok }) => (
          <div
            key={d.label}
            className={`rounded-2xl bg-card p-5 ring-2 ${
              ok ? "ring-emerald-500/40" : "ring-rose-500/35"
            }`}
          >
            <span
              className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-700 ${
                ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
              }`}
            >
              <Icon name={ok ? "check" : "close"} size={14} />
              {d.label}
            </span>
            <p className="font-display text-lg font-700 leading-snug simple:text-xl">“{d.text}”</p>
            {d.why && <p className="mt-2.5 text-sm text-foreground/60">{d.why}</p>}
          </div>
        ))}
      </div>

      {s.contrast && (
      <div className="grid gap-4 sm:grid-cols-2">
        {s.contrast.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl bg-cream p-5 text-center ring-2 ring-ink/10"
          >
            <div className="font-display text-2xl font-800 text-orange">{c.label}</div>
            <p className="mt-1 text-foreground/65">{c.text}</p>
          </div>
        ))}
      </div>
      )}

      {s.closing && <p className="text-center font-display text-lg font-700">{s.closing}</p>}
    </div>
  );
}

function Scripts({ s, lang }: { s: ScriptsSection; lang: Lang }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl bg-rose-50 p-5 ring-2 ring-rose-500/30">
        <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-700 text-rose-800">
          <Icon name="close" size={14} />
          {s.anti.label}
        </span>
        <p className="font-display text-lg font-700 leading-snug text-rose-950/85 line-through decoration-rose-400/60 simple:text-xl">
          {s.anti.text}
        </p>
        {s.anti.why && <p className="mt-2 text-sm text-rose-900/70">{s.anti.why}</p>}
      </div>

      {s.scripts.map((sc) => (
        <div key={sc.label} className="rounded-2xl bg-card ring-2 ring-ink/10">
          <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-5 py-3.5">
            <span className="font-display font-800 simple:text-lg">{sc.label}</span>
            <CopyButton text={sc.body} label={UI[lang].copy} done={UI[lang].copied} />
          </div>
          <p dir="auto" className="px-5 py-4 leading-relaxed text-foreground/85 simple:text-lg simple:leading-loose">
            {withSlots(sc.body)}
          </p>
          {sc.why && (
            <div className="flex items-start gap-2 border-t border-ink/8 bg-cream/60 px-5 py-3">
              <span className="font-mono-tech shrink-0 text-xs font-700 uppercase tracking-[0.12em] text-orange">
                {s.whyLabel}
              </span>
              <p className="text-sm text-foreground/65">{sc.why}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Cta({ s, url }: { s: CtaSection; url: string }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:rounded-[2.5rem] sm:p-14">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div className="pointer-events-none absolute -top-16 start-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-orange/30 blur-3xl" />

      <div className="relative flex flex-col items-center gap-5 text-center">
        <h3 className="font-display text-2xl font-800 leading-tight tracking-tight sm:text-4xl">
          {s.title}
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-lg simple:text-lg simple:text-white/85 simple:sm:text-xl">{s.body}</p>

        <ul className="my-1 grid w-full gap-2 text-start sm:my-2 sm:grid-cols-2 sm:gap-2.5">
          {s.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-sm text-white/80 sm:text-base simple:text-lg">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange text-white sm:h-6 sm:w-6">
                <Icon name="check" size={12} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        {/* Who it's for — filtering out the wrong people builds more trust than hype. */}
        <div className="grid w-full gap-3 text-start sm:grid-cols-2">
          {[
            { label: s.fit.goodLabel, text: s.fit.good, ok: true },
            { label: s.fit.badLabel, text: s.fit.bad, ok: false },
          ].map((f) => (
            <div
              key={f.label}
              className={`rounded-2xl p-4 ring-1 ${
                f.ok ? "bg-white/8 ring-emerald-400/30" : "bg-white/5 ring-white/10"
              }`}
            >
              <span
                className={`mb-1.5 inline-flex items-center gap-1.5 text-xs font-700 ${
                  f.ok ? "text-emerald-300" : "text-white/45"
                }`}
              >
                <Icon name={f.ok ? "check" : "close"} size={13} />
                {f.label}
              </span>
              <p className="text-sm text-white/75 simple:text-base">{f.text}</p>
            </div>
          ))}
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lift mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange px-6 py-4 font-display text-base font-700 text-white shadow-[0_12px_26px_-12px_rgba(242,98,42,0.95)] hover:bg-orange-deep sm:w-auto sm:px-8 sm:text-lg"
        >
          {s.button}
          <Icon name="arrow" size={20} className="rtl:-scale-x-100" />
        </a>
        <p className="font-mono-tech text-xs text-white/45">{s.note}</p>
      </div>
    </div>
  );
}


/** A labelled block inside a service card. */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono-tech mb-1 text-xs font-700 uppercase tracking-[0.12em] text-orange">
        {label}
      </dt>
      <dd className="text-[0.95rem] leading-relaxed text-foreground/75">{children}</dd>
    </div>
  );
}

function Service({ s, lang }: { s: ServiceSection; lang: Lang }) {
  const L = s.labels;
  return (
    <div className="flex flex-col gap-5">
      {/* the one line that is the offer */}
      <div className="rounded-2xl bg-white p-5 shadow-hard ring-2 ring-ink sm:p-6">
        <span className="font-mono-tech text-xs font-700 uppercase tracking-[0.16em] text-orange">
          {L.sellAs}
        </span>
        <p className="mt-2 font-display text-lg font-700 leading-relaxed sm:text-xl">
          “{s.sellAs}”
        </p>
      </div>

      {/* the owner's own words */}
      <blockquote className="rounded-2xl bg-cream/80 p-5 ring-1 ring-ink/10">
        <span className="font-mono-tech mb-1.5 block text-xs font-700 uppercase tracking-[0.12em] text-ink/45">
          {L.problem}
        </span>
        <p className="border-s-4 border-orange/50 ps-4 text-[0.95rem] italic leading-relaxed text-foreground/80">
          {s.problem}
        </p>
      </blockquote>

      {/* the numbers */}
      <div>
        <span className="font-mono-tech mb-2.5 block text-xs font-700 uppercase tracking-[0.12em] text-orange">
          {L.stats}
        </span>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {s.stats.map((st) => (
            <div
              key={st.text}
              className="flex gap-3 rounded-2xl bg-card p-4 ring-2 ring-ink/10 transition-all hover:ring-orange/35"
            >
              <span className="font-display shrink-0 text-2xl font-800 leading-none text-orange">
                {st.value}
              </span>
              <span className="text-sm leading-snug text-foreground/70">{st.text}</span>
            </div>
          ))}
        </div>
        {s.statsNote && (
          <p className="mt-2.5 text-sm text-foreground/50">{s.statsNote}</p>
        )}
      </div>

      {s.callout && (
        <div className="rounded-2xl bg-orange-soft p-5 ring-1 ring-orange/25">
          <span className="font-mono-tech text-xs font-700 uppercase tracking-[0.14em] text-orange-deep">
            {s.callout.label}
          </span>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/85">{s.callout.text}</p>
        </div>
      )}

      {/* what you build + what you ask */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-card p-5 ring-2 ring-ink/10">
          <Field label={L.build}>
            <ul className="flex flex-col gap-2">
              {s.build.map((b) => (
                <li key={b} className="flex gap-2">
                  <Icon name="check" size={15} className="mt-1 shrink-0 text-orange" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Field>
        </div>
        <div className="rounded-2xl bg-card p-5 ring-2 ring-ink/10">
          <Field label={L.discovery}>
            <ol className="flex flex-col gap-2">
              {s.discovery.map((q, i) => (
                <li key={q} className="flex gap-2.5">
                  <span className="font-mono-tech shrink-0 text-sm font-700 text-orange">
                    {i + 1}
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </Field>
        </div>
      </div>

      {/* the words to say */}
      <CopyBlock
        title={L.pitch}
        text={s.pitch}
        copyLabel={UI[lang].copy}
        copiedLabel={UI[lang].copied}
      />

      {s.extraList && (
        <div className="rounded-2xl bg-card p-5 ring-2 ring-ink/10">
          <Field label={s.extraList.label}>
            <ol className="flex flex-col gap-2">
              {s.extraList.items.map((it, i) => (
                <li key={it} className="flex gap-2.5">
                  <span className="font-mono-tech shrink-0 text-sm font-700 text-ink/30">
                    {i + 1}
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ol>
          </Field>
        </div>
      )}

      {/* buyers / pricing / kpi */}
      <dl className="grid gap-4 rounded-2xl bg-cream/70 p-5 ring-1 ring-ink/10 sm:grid-cols-3">
        <Field label={L.buyers}>
          {s.buyers}
          {s.buyersRule && (
            <span className="mt-1.5 block font-700 text-ink/70">{s.buyersRule}</span>
          )}
        </Field>
        <Field label={L.pricing}>{s.pricing}</Field>
        <Field label={L.kpi}>{s.kpi}</Field>
      </dl>

      {/* the objection */}
      <div className="rounded-2xl bg-card ring-2 ring-ink/10">
        <div className="flex items-start gap-2.5 border-b border-ink/8 px-5 py-3.5">
          <span className="font-mono-tech shrink-0 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-700 text-rose-800">
            {L.objection}
          </span>
          <p className="font-display font-700 italic">“{s.objection.q}”</p>
        </div>
        <div className="flex items-start gap-2.5 px-5 py-4">
          <span className="font-mono-tech shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-700 text-emerald-800">
            {L.answer}
          </span>
          <p className="text-[0.95rem] leading-relaxed text-foreground/80">{s.objection.a}</p>
        </div>
      </div>
    </div>
  );
}

function Points({ s }: { s: PointsSection }) {
  return (
    <div className="flex flex-col gap-3">
      {s.points.map((p, i) => (
        <div
          key={p.title}
          className="flex gap-4 rounded-2xl bg-card p-5 ring-2 ring-ink/10 transition-all hover:-translate-y-0.5 hover:ring-orange/35"
        >
          <span className="font-display shrink-0 text-2xl font-800 leading-none text-ink/15">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-lg font-700 leading-snug">{p.title}</h3>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-foreground/70">{p.text}</p>
          </div>
        </div>
      ))}
      {s.closing && (
        <p className="mt-2 rounded-2xl bg-orange-soft px-5 py-4 text-center font-display text-lg font-700 ring-1 ring-orange/20">
          {s.closing}
        </p>
      )}
    </div>
  );
}

export function PlanSectionView({
  s,
  lang,
  communityUrl,
}: {
  s: PlanSection;
  lang: Lang;
  communityUrl: string;
}) {
  switch (s.kind) {
    case "cards":
      return (
        <SectionShell s={s}>
          <Cards s={s} />
        </SectionShell>
      );
    case "scorecard":
      return (
        <SectionShell s={s} tinted>
          <NicheScorecard s={s} />
        </SectionShell>
      );
    case "framework":
      return (
        <SectionShell s={s}>
          <Framework s={s} lang={lang} />
        </SectionShell>
      );
    case "template":
      return (
        <SectionShell s={s} tinted>
          <Template s={s} lang={lang} />
        </SectionShell>
      );
    case "tracker":
      return (
        <SectionShell s={s}>
          <ProspectTracker s={s} />
        </SectionShell>
      );
    case "scripts":
      return (
        <SectionShell s={s} tinted>
          <Scripts s={s} lang={lang} />
        </SectionShell>
      );
    case "days":
      return (
        <SectionShell s={s}>
          <DayChecklist s={s} />
          <p className="mt-6 rounded-2xl bg-orange-soft px-5 py-4 text-center font-display text-lg font-700 ring-1 ring-orange/20">
            {s.closing}
          </p>
        </SectionShell>
      );
    case "service":
      return (
        <SectionShell s={s}>
          <Service s={s} lang={lang} />
        </SectionShell>
      );
    case "roi":
      return (
        <SectionShell s={s} tinted>
          <RoiCalculator s={s} />
          {s.note && <p className="mt-5 text-center text-sm text-foreground/55">{s.note}</p>}
        </SectionShell>
      );
    case "points":
      return (
        <SectionShell s={s} tinted>
          <Points s={s} />
        </SectionShell>
      );
    case "cta":
      return (
        <section id={`s${s.num}`} data-plan-section={s.num} className="scroll-mt-28 py-12 sm:py-20">
          <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
            <Reveal>
              <Cta s={s} url={communityUrl} />
            </Reveal>
          </div>
        </section>
      );
  }
}
