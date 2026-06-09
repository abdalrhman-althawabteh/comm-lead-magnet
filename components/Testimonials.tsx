"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading, accentBg, accentSolid } from "@/components/ui/primitives";

export function Testimonials() {
  const { t } = useApp();
  const tm = t.testimonials;

  return (
    <Section id="testimonials" className="bg-lavender-soft rounded-[3rem]">
      <SectionHeading eyebrow={tm.eyebrow} title={tm.title} subtitle={tm.subtitle} />
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-2">
        {tm.items.map((item) => (
          <figure
            key={item.name}
            className="mb-5 break-inside-avoid rounded-3xl bg-white p-6 ring-2 ring-white shadow-soft"
          >
            <div className="mb-3 text-2xl text-yellow">★★★★★</div>
            <blockquote className="text-foreground/80">“{item.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className={`grid h-11 w-11 place-items-center rounded-full text-white font-700 ${accentSolid[item.accent]}`}>
                {item.name.charAt(0)}
              </div>
              <div>
                <div className="font-display font-700">{item.name}</div>
                <div className="text-sm text-foreground/55">{item.role}</div>
              </div>
            </figcaption>
            {/* subtle accent tint to vary cards (kept minimal) */}
            <span className={`sr-only ${accentBg[item.accent]}`} />
          </figure>
        ))}
      </div>
    </Section>
  );
}
