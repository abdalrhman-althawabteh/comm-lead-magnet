"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";

export function HowItWorks() {
  const { t } = useApp();
  const h = t.how;

  return (
    <Section id="how" className="bg-grid rounded-[2.5rem]">
      <SectionHeading eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />
      <div className="relative grid gap-8 md:grid-cols-3">
        <div className="pointer-events-none absolute inset-x-[16%] top-9 hidden h-0.5 bg-ink/10 md:block" />
        {h.steps.map((step, i) => (
          <div key={step.title} className="relative flex flex-col items-center text-center">
            <div className="relative mb-5 grid h-18 w-18 place-items-center rounded-2xl bg-orange text-white shadow-soft ring-8 ring-cream" style={{ height: "4.5rem", width: "4.5rem" }}>
              <Icon name={step.icon} size={30} />
              <span className="font-mono-tech absolute -bottom-2 -end-2 grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-700 text-white">
                {i + 1}
              </span>
            </div>
            <h3 className="font-display text-xl font-700">{step.title}</h3>
            <p className="mt-2 max-w-xs text-foreground/65">{step.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
