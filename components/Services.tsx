"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading, accentBg, accentRing } from "@/components/ui/primitives";

export function Services() {
  const { t } = useApp();
  const s = t.services;

  return (
    <Section id="services">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {s.cards.map((c, i) => (
          <article
            key={c.title}
            className={`group rounded-3xl bg-card p-6 ring-2 ${accentRing[c.accent]} shadow-soft transition-transform hover:-translate-y-1.5`}
          >
            <div
              className={`mb-4 grid h-14 w-14 place-items-center rounded-2xl text-3xl ${accentBg[c.accent]} transition-transform group-hover:scale-110`}
            >
              {c.emoji}
            </div>
            <h3 className="font-display text-xl font-700">{c.title}</h3>
            <p className="mt-2 text-foreground/65">{c.text}</p>
            <span className="mt-4 inline-block text-xs font-700 text-foreground/35">
              0{i + 1}
            </span>
          </article>
        ))}
      </div>
    </Section>
  );
}
