"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section } from "@/components/ui/primitives";

export function StatsBand() {
  const { t } = useApp();
  const s = t.stats;

  return (
    <Section>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl">{s.title}</h2>
          <p className="text-foreground/65">{s.subtitle}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {s.items.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl bg-card p-6 text-center ring-2 ring-ink/10"
            >
              <div className="font-display text-4xl font-800 text-orange">{item.value}</div>
              <div className="mt-1 text-sm font-700 text-foreground/60">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
