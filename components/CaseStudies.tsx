"use client";

import { useApp } from "@/components/LanguageProvider";
import {
  Section,
  SectionHeading,
  Button,
  accentBg,
  accentText,
  accentRing,
} from "@/components/ui/primitives";

export function CaseStudies() {
  const { t, openLeadModal } = useApp();
  const c = t.cases;

  return (
    <Section id="cases">
      <SectionHeading eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <div className="grid gap-6 md:grid-cols-3">
        {c.items.map((item) => (
          <article
            key={item.title}
            className={`flex flex-col rounded-3xl bg-card p-6 ring-2 ${accentRing[item.accent]} shadow-soft transition-transform hover:-translate-y-1.5`}
          >
            <div className="flex items-center justify-between">
              <div className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${accentBg[item.accent]}`}>
                {item.emoji}
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-700 ${accentBg[item.accent]} ${accentText[item.accent]}`}>
                {item.tag}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-700">{item.title}</h3>
            <p className="mt-2 text-foreground/65">{item.text}</p>
            <div className={`mt-4 rounded-2xl px-4 py-3 ${accentBg[item.accent]}`}>
              <span className={`font-display text-lg font-700 ${accentText[item.accent]}`}>
                {item.metric}
              </span>
            </div>
            <Button
              variant="white"
              onClick={openLeadModal}
              className="mt-5 w-full text-sm"
            >
              {c.cardCta} →
            </Button>
          </article>
        ))}
      </div>
    </Section>
  );
}
