"use client";

import { useApp } from "@/components/LanguageProvider";
import { Button, Pill } from "@/components/ui/primitives";

export function Hero() {
  const { t, openLeadModal } = useApp();
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden pt-10 sm:pt-16 pb-12">
      {/* floating decorative blobs */}
      <div className="pointer-events-none absolute -top-10 end-[-60px] h-72 w-72 animate-blob bg-yellow/40 blur-2xl" />
      <div className="pointer-events-none absolute top-40 start-[-80px] h-64 w-64 animate-blob bg-sky/30 blur-2xl" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 pop-in">
          <Pill className="bg-white text-orange-deep">{h.badge}</Pill>

          <h1 className="font-display text-4xl font-700 leading-[1.08] sm:text-5xl md:text-6xl">
            {h.titleLine1}{" "}
            <span className="relative inline-block text-orange-deep">
              {h.titleHighlight}
              <svg
                className="absolute -bottom-2 start-0 w-full"
                viewBox="0 0 200 14"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 9C50 3 150 3 197 9"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-yellow"
                />
              </svg>
            </span>{" "}
            {h.titleLine2}
          </h1>

          <p className="max-w-xl text-lg text-foreground/70">{h.subtitle}</p>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={openLeadModal}>🎁 {h.ctaPrimary}</Button>
            <Button variant="white" onClick={() => document.getElementById("how")?.scrollIntoView()}>
              {h.ctaSecondary}
            </Button>
          </div>

          {/* stat pills */}
          <div className="mt-3 flex flex-wrap gap-2.5">
            {h.stats.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-2 ring-border-soft shadow-soft"
              >
                <span className="font-display text-lg font-700 text-orange-deep">{s.value}</span>
                <span className="text-sm font-700 text-foreground/60">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual card */}
        <div className="relative pop-in" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 animate-blob bg-gradient-to-br from-orange via-yellow to-pink opacity-90" />
            <div className="absolute inset-6 grid animate-floaty place-items-center rounded-[2.5rem] bg-white/90 shadow-soft ring-2 ring-white">
              <div className="text-center">
                <div className="text-7xl">🤖</div>
                <div className="mt-3 font-display text-xl font-700">AI, shipped.</div>
              </div>
            </div>

            {/* floating mini cards */}
            <div className="absolute -start-4 top-10 flex animate-floaty items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-soft ring-2 ring-border-soft" style={{ animationDelay: "0.6s" }}>
              <span className="text-xl">💬</span>
              <span className="text-sm font-700">Chatbot live</span>
            </div>
            <div className="absolute -end-2 bottom-12 flex animate-floaty items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-soft ring-2 ring-border-soft" style={{ animationDelay: "1.2s" }}>
              <span className="text-xl">⚡</span>
              <span className="text-sm font-700">+3x faster</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
