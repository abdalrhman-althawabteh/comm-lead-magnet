"use client";

import { useState } from "react";
import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";

export function FAQ() {
  const { t } = useApp();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-grid rounded-[2.5rem]">
      <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {f.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl bg-card ring-2 transition-colors ${
                isOpen ? "ring-orange/40" : "ring-ink/10"
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className="font-display text-lg font-700">{item.q}</span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                    isOpen ? "bg-orange text-white" : "bg-cream text-ink ring-1 ring-ink/12"
                  }`}
                >
                  <Icon name={isOpen ? "minus" : "plus"} size={18} />
                </span>
              </button>
              <div
                className="grid transition-all duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-foreground/70">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
