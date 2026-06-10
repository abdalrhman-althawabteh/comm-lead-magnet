"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";

export function FinalCTA() {
  const { t, openLeadModal } = useApp();
  const f = t.finalCta;

  return (
    <Section>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-center text-white sm:p-16">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
        <div className="pointer-events-none absolute -top-16 start-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-orange/30 blur-3xl" />

        <div className="relative flex flex-col items-center gap-5">
          <span className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/85 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {f.badge}
          </span>
          <h2 className="font-display text-3xl font-800 leading-tight tracking-tight sm:text-5xl max-w-3xl">
            {f.title}
          </h2>
          <p className="max-w-xl text-white/75 sm:text-lg">{f.subtitle}</p>
          <Button onClick={openLeadModal} className="mt-2 text-lg px-8 py-4">
            <Icon name="download" size={20} />
            {f.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
