"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, Button, Pill } from "@/components/ui/primitives";

export function FinalCTA() {
  const { t, openLeadModal } = useApp();
  const f = t.finalCta;

  return (
    <Section>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange via-orange-deep to-pink p-10 text-center text-white shadow-soft sm:p-16">
        <div className="pointer-events-none absolute -top-10 -start-10 h-40 w-40 rounded-full bg-white/15 blur-xl" />
        <div className="pointer-events-none absolute -bottom-12 -end-8 h-48 w-48 rounded-full bg-yellow/30 blur-xl" />

        <div className="relative flex flex-col items-center gap-5">
          <Pill className="bg-white/90 text-orange-deep">{f.badge}</Pill>
          <h2 className="font-display text-3xl font-700 leading-tight sm:text-5xl max-w-3xl">
            {f.title}
          </h2>
          <p className="max-w-xl text-white/85 sm:text-lg">{f.subtitle}</p>
          <Button
            variant="white"
            onClick={openLeadModal}
            className="mt-2 text-lg px-9 py-4 text-orange-deep"
          >
            🎁 {f.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
