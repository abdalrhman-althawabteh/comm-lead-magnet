"use client";

import { useApp } from "@/components/LanguageProvider";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icons";

const SOCIALS = [
  { name: "instagram" as const, href: "https://www.instagram.com/abd_thawabteh/", label: "Instagram" },
  { name: "youtube" as const, href: "https://www.youtube.com/@aboodalthawabteh3306", label: "YouTube" },
];

export function Footer() {
  const { t } = useApp();
  const f = t.footer;

  return (
    <footer className="mt-10 bg-ink text-white/80">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-3">
          <Logo size={34} textClassName="text-white" />
          <p className="max-w-xs text-sm text-white/55">{f.tagline}</p>
          <div className="mt-2 flex gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white/80 transition-colors hover:bg-orange hover:text-white"
              >
                <Icon name={s.name} size={20} />
              </a>
            ))}
          </div>
        </div>

        {f.columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <h4 className="font-display font-700 text-white">{col.title}</h4>
            {col.links.map((l) => (
              <a key={l.label} href={l.href} className="text-sm text-white/55 transition-colors hover:text-orange">
                {l.label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-white/45 sm:px-8">
          © 2026 Leads Alchemy. {f.rights}
        </div>
      </div>
    </footer>
  );
}
