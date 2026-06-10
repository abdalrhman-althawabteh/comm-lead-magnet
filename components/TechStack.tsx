"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";

export function TechStack() {
  const { t } = useApp();
  const tech = t.tech;

  return (
    <Section id="tech">
      <SectionHeading eyebrow={tech.eyebrow} title={tech.title} subtitle={tech.subtitle} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {tech.tools.map((tool) => (
          <div
            key={tool}
            className="flex items-center justify-center rounded-2xl bg-card px-3 py-6 text-center ring-2 ring-ink/10 transition-all hover:-translate-y-1 hover:ring-orange/40"
          >
            <span className="font-mono-tech text-sm font-500 text-ink/80">{tool}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
