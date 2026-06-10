"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";

export function Services() {
  const { t } = useApp();
  const s = t.services;

  return (
    <Section id="services">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.cards.map((c, i) => (
          <article
            key={c.title}
            className="group rounded-3xl bg-card p-6 ring-2 ring-ink/10 transition-all hover:-translate-y-1.5 hover:ring-orange/40 hover:shadow-soft"
          >
            <div className="mb-4 grid h-13 w-13 place-items-center rounded-2xl bg-orange-soft text-orange ring-1 ring-orange/20 transition-colors group-hover:bg-orange group-hover:text-white">
              <Icon name={c.icon} size={26} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-700">{c.title}</h3>
              <span className="font-mono-tech text-xs text-ink/30">0{i + 1}</span>
            </div>
            <p className="mt-2 text-foreground/65">{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
