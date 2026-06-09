"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/LanguageProvider";
import { BRAND } from "@/lib/content";
import { Button } from "@/components/ui/primitives";

export function Navbar() {
  const { t, toggleLang, openLeadModal } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6 transition-all ${
          scrolled
            ? "bg-white/85 backdrop-blur-md ring-2 ring-border-soft shadow-soft"
            : "bg-white/55 backdrop-blur-sm ring-1 ring-border-soft/60"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-700">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-orange text-white shadow-[0_8px_18px_-6px_rgba(255,122,61,0.9)]">
            ✦
          </span>
          <span>
            Nexora<span className="text-orange-deep"> AI</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {t.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-700 text-foreground/70 transition-colors hover:text-orange-deep"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="btn-lift grid h-10 min-w-10 place-items-center rounded-full bg-white px-3 text-sm font-700 ring-2 ring-border-soft hover:ring-orange/50"
          >
            🌐 {t.langLabel}
          </button>
          <Button onClick={openLeadModal} className="hidden px-5 py-2.5 text-sm sm:inline-flex">
            {t.nav.cta}
          </Button>
        </div>
      </nav>
    </header>
  );
}
