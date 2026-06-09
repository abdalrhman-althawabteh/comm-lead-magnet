"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading, accentBg, accentRing } from "@/components/ui/primitives";

export function TechStack() {
  const { t } = useApp();
  const tech = t.tech;

  return (
    <Section id="tech">
      <SectionHeading eyebrow={tech.eyebrow} title={tech.title} subtitle={tech.subtitle} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tech.cards.map((c) => (
          <article
            key={c.title}
            className={`flex flex-col items-center rounded-3xl bg-card p-6 text-center ring-2 ${accentRing[c.accent]} shadow-soft transition-transform hover:-translate-y-1.5`}
          >
            <div className={`grid h-16 w-16 place-items-center rounded-2xl text-3xl ${accentBg[c.accent]}`}>
              {c.emoji}
            </div>
            <h3 className="mt-4 font-display text-lg font-700">{c.title}</h3>
            <p className="mt-1.5 text-sm text-foreground/60">{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
