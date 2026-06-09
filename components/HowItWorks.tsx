"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";

const stepColors = ["bg-orange", "bg-mint", "bg-sky"];

export function HowItWorks() {
  const { t } = useApp();
  const h = t.how;

  return (
    <Section id="how" className="bg-dots rounded-[3rem]">
      <SectionHeading eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />
      <div className="relative grid gap-8 md:grid-cols-3">
        {/* connecting line */}
        <div className="pointer-events-none absolute inset-x-[16%] top-9 hidden h-0.5 bg-border-soft md:block" />
        {h.steps.map((step, i) => (
          <div key={step.title} className="relative flex flex-col items-center text-center">
            <div
              className={`mb-5 grid h-18 w-18 place-items-center rounded-full ${stepColors[i]} text-3xl text-white ring-8 ring-background shadow-soft`}
              style={{ height: "4.5rem", width: "4.5rem" }}
            >
              {step.emoji}
            </div>
            <span className="mb-2 font-display text-sm font-700 text-foreground/40">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-xl font-700">{step.title}</h3>
            <p className="mt-2 max-w-xs text-foreground/65">{step.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
