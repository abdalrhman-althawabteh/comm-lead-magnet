"use client";

import { useApp } from "@/components/LanguageProvider";
import { Section, SectionHeading, Button } from "@/components/ui/primitives";

export function Pricing() {
  const { t, openLeadModal } = useApp();
  const p = t.pricing;

  return (
    <Section id="pricing">
      <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        {p.plans.map((plan) => {
          const hot = plan.highlighted;
          return (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-[2rem] p-7 shadow-soft transition-transform hover:-translate-y-1.5 ${
                hot
                  ? "bg-foreground text-white ring-4 ring-orange md:-mt-4 md:mb-4"
                  : "bg-card ring-2 ring-border-soft"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-orange px-4 py-1 text-xs font-700 text-white shadow-soft">
                  {plan.badge}
                </span>
              )}
              <h3 className="font-display text-lg font-700 opacity-80">{plan.name}</h3>
              <div className="mt-2 flex items-end gap-1">
                <span className="font-display text-4xl font-700">{plan.price}</span>
                <span className={`mb-1.5 text-sm ${hot ? "text-white/60" : "text-foreground/50"}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-700 ${
                        hot ? "bg-orange text-white" : "bg-mint-soft text-mint"
                      }`}
                    >
                      ✓
                    </span>
                    <span className={hot ? "text-white/85" : "text-foreground/75"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={openLeadModal}
                variant={hot ? "primary" : "white"}
                className="mt-7 w-full"
              >
                {plan.cta}
              </Button>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
