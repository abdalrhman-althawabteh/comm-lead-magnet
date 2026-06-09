"use client";

import { useApp } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useApp();
  const f = t.footer;

  return (
    <footer className="mt-10 bg-foreground text-white/80">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 font-display text-xl font-700 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-orange text-white">✦</span>
            Nexora<span className="text-orange"> AI</span>
          </div>
          <p className="max-w-xs text-sm text-white/60">{f.tagline}</p>
          <div className="mt-2 flex gap-2">
            {["𝕏", "in", "ig", "▶"].map((s) => (
              <span
                key={s}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-sm transition-colors hover:bg-orange"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {f.columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <h4 className="font-display font-700 text-white">{col.title}</h4>
            {col.links.map((l) => (
              <a key={l.label} href={l.href} className="text-sm text-white/60 transition-colors hover:text-orange">
                {l.label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 text-xs text-white/45 sm:px-8">
          <span>© 2026 Nexora AI. {f.rights}</span>
          <span>Powered by Claude 🤖</span>
        </div>
      </div>
    </footer>
  );
}
