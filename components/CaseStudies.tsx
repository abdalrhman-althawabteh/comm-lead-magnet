"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";

export function CaseStudies() {
  const { t, openLeadModal } = useApp();
  const c = t.cases;

  return (
    <Section id="cases">
      <SectionHeading eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <div className="grid gap-5 md:grid-cols-3">
        {c.items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col rounded-3xl bg-card p-6 ring-2 ring-ink/10 transition-all hover:-translate-y-1.5 hover:shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="grid h-13 w-13 place-items-center rounded-2xl bg-orange-soft text-orange ring-1 ring-orange/20">
                <Icon name={item.icon} size={26} />
              </div>
              <span className="font-mono-tech rounded-full bg-cream px-3 py-1 text-xs font-500 text-ink/60 ring-1 ring-ink/10">
                {item.tag}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-700">{item.title}</h3>
            <p className="mt-2 text-foreground/65">{item.text}</p>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-white">
              <Icon name="spark" size={16} className="text-orange" />
              <span className="font-display text-base font-700">{item.metric}</span>
            </div>
            <Button variant="outline" onClick={openLeadModal} className="mt-5 w-full text-sm">
              {c.cardCta}
              <Icon name="arrow" size={16} className="rtl:-scale-x-100" />
            </Button>
          </article>
        ))}
      </div>
    </Section>
  );
}
