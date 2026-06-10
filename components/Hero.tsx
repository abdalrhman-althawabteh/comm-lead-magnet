"use client";

import { useApp } from "@/components/LanguageProvider";
import { Button, Pill, ToolPill } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icons";
import { BrowserMock } from "@/components/ui/BrowserMock";

export function Hero() {
  const { t, openLeadModal } = useApp();
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden bg-grid">
      <div className="glow-peach pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-7 px-5 pt-14 pb-12 text-center sm:px-8 sm:pt-20">
        <Pill className="pop-in ring-orange/30 text-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          {h.badge}
        </Pill>

        <h1 className="pop-in font-display text-4xl font-800 leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
          {h.titlePre} <span className="marker">{h.titleMark}</span> {h.titlePost}
        </h1>

        <p className="pop-in max-w-2xl text-lg text-foreground/70">{h.subtitle}</p>

        <div className="pop-in flex flex-wrap items-center justify-center gap-3">
          <Button onClick={openLeadModal}>
            {h.ctaPrimary}
            <Icon name="arrow" size={18} className="rtl:-scale-x-100" />
          </Button>
          <Button
            variant="outline"
            onClick={() => document.getElementById("how")?.scrollIntoView()}
          >
            {h.ctaSecondary}
          </Button>
        </div>

        {/* works with */}
        <div className="pop-in mt-2 flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-mono-tech text-xs uppercase tracking-[0.15em] text-foreground/45">
            {h.worksWithLabel}
          </span>
          {h.tools.map((tool) => (
            <ToolPill key={tool}>{tool}</ToolPill>
          ))}
        </div>
      </div>

      {/* browser mockup */}
      <div className="relative mx-auto -mb-px w-full max-w-4xl px-5 pb-2 sm:px-8">
        <BrowserMock />
      </div>
    </section>
  );
}
