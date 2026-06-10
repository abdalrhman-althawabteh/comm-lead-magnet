"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Icon, Stars } from "@/components/ui/Icons";

export function Testimonials() {
  const { t } = useApp();
  const tm = t.testimonials;

  return (
    <Section id="testimonials">
      <SectionHeading eyebrow={tm.eyebrow} title={tm.title} subtitle={tm.subtitle} />
      <div className="columns-1 gap-5 sm:columns-2">
        {tm.items.map((item) => (
          <figure
            key={item.name}
            className="mb-5 break-inside-avoid rounded-3xl bg-card p-6 ring-2 ring-ink/10"
          >
            <div className="mb-3 flex items-center justify-between">
              <Stars />
              <Icon name="quote" size={22} className="text-orange/40" />
            </div>
            <blockquote className="text-foreground/80">{item.quote}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-orange text-white font-700">
                {item.name.charAt(0)}
              </div>
              <div>
                <div className="font-display font-700">{item.name}</div>
                <div className="text-sm text-foreground/55">{item.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
