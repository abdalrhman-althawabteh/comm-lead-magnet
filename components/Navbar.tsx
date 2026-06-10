"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icons";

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
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-6 transition-all ${
          scrolled
            ? "bg-white/90 backdrop-blur-md ring-2 ring-ink/10 shadow-soft"
            : "bg-white/60 backdrop-blur-sm ring-1 ring-ink/10"
        }`}
      >
        <a href="#top" aria-label="Leads Alchemy home">
          <Logo size={32} />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {t.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-700 text-foreground/70 transition-colors hover:text-orange"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="btn-lift inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 text-sm font-700 ring-2 ring-ink/15 hover:ring-orange/60"
          >
            <Icon name="globe" size={17} />
            {t.langLabel}
          </button>
          <Button onClick={openLeadModal} className="hidden px-5 py-2.5 text-sm sm:inline-flex">
            {t.nav.cta}
          </Button>
        </div>
      </nav>
    </header>
  );
}
