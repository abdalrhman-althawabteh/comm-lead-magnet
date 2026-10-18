"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/LanguageProvider";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icons";
import type { Plan } from "@/lib/plans/types";
import { PlanSectionView } from "./PlanSections";
import { Reveal } from "./interactive";

/** Every community link on the page. Opens Skool in a new tab. */
function CommunityLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

/** Reading progress. A slim bar on phones, the 01…08 rail on wide screens. */
function Progress({ nums }: { nums: string[] }) {
  const [active, setActive] = useState(nums[0]);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-plan-section]");
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (seen) setActive(seen.target.getAttribute("data-plan-section") ?? nums[0]);
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [nums]);

  return (
    <>
      {/* phones: a hairline under the sticky header */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent lg:hidden"
      >
        <div
          className="h-full bg-orange transition-[width] duration-150 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* wide screens: the numbered rail */}
      <nav
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 start-5 z-30 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex"
      >
        {nums.map((n) => {
          const on = n === active;
          return (
            <a
              key={n}
              href={`#s${n}`}
              className={`pointer-events-auto font-mono-tech text-xs font-700 tabular-nums transition-all ${
                on ? "text-orange" : "text-ink/25 hover:text-ink/50"
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`block h-px transition-all ${on ? "w-5 bg-orange" : "w-2.5 bg-ink/20"}`}
                />
                {n}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

export function PlanPage({ plan }: { plan: Plan }) {
  const { lang, toggleLang, t } = useApp();
  const c = plan[lang];
  const url = plan.communityUrl;

  return (
    // `contents` keeps the body's flex column; the attribute only switches the look.
    <div data-look={plan.look} className="contents">
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav className="mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-2xl bg-white/90 px-3 py-2.5 ring-2 ring-ink/10 backdrop-blur-md sm:px-6">
          {/* Brand mark only — deliberately not a link. Nothing here leads off this page
              except the community. */}
          <span className="shrink-0">
            <Logo size={28} />
          </span>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={toggleLang}
              aria-label="Switch language"
              className="btn-lift inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-2.5 text-sm font-700 ring-2 ring-ink/15 hover:ring-orange/60 sm:px-3"
            >
              <Icon name="globe" size={17} />
              <span className="hidden sm:inline">{t.langLabel}</span>
            </button>

            <CommunityLink
              href={url}
              className="btn-lift inline-flex h-10 items-center gap-1.5 rounded-xl bg-orange px-3.5 text-sm font-700 text-white shadow-[0_10px_22px_-12px_rgba(242,98,42,0.95)] hover:bg-orange-deep sm:px-5"
            >
              <Icon name="users" size={16} />
              {c.navCta}
            </CommunityLink>
          </div>
        </nav>
      </header>

      <Progress nums={c.sections.map((s) => s.num)} />

      <main className="flex-1">
        {/* Hero — the video's hook. */}
        <section className="relative overflow-hidden bg-grid">
          <div className="glow-peach pointer-events-none absolute inset-0" />
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-5 pt-12 pb-10 text-center sm:gap-6 sm:px-8 sm:pt-20 sm:pb-14">
            <span className="pop-in simple:hidden font-mono-tech rounded-full bg-white px-4 py-1.5 text-xs font-700 uppercase tracking-[0.16em] text-orange ring-2 ring-orange/30 sm:text-sm">
              {c.eyebrow}
            </span>

            <h1 className="pop-in font-display text-[1.75rem] font-800 leading-[1.25] tracking-tight sm:text-5xl sm:leading-[1.15] simple:text-[2.4rem] simple:sm:text-6xl">
              {c.titlePre} <span className="marker">{c.titleMark}</span> {c.titlePost}
            </h1>

            <p className="pop-in max-w-2xl text-base text-foreground/70 sm:text-lg simple:text-xl simple:leading-relaxed simple:text-foreground/80 simple:sm:text-2xl">{c.subtitle}</p>

            <div className="pop-in flex flex-wrap items-center justify-center gap-2 simple:hidden">
              {c.meta.map((m) => (
                <span
                  key={m}
                  className="font-mono-tech rounded-full bg-white px-3 py-1.5 text-xs font-500 text-ink/70 ring-1 ring-ink/15 sm:px-3.5 sm:text-sm"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap. The numbered rail is lg-only, so on a phone this is the only
            map of the page. Derived from the sections — no data to keep in sync. */}
        <div className="mx-auto w-full max-w-4xl px-5 pb-5 sm:px-8">
          <Reveal>
            <ol className="grid gap-1 rounded-3xl bg-card p-3 ring-2 ring-ink/10 sm:grid-cols-2 sm:gap-1.5 sm:p-4">
              {c.sections.map((s) => (
                <li key={s.num}>
                  <a
                    href={`#s${s.num}`}
                    className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-orange-soft"
                  >
                    <span className="font-mono-tech text-xs font-700 tabular-nums text-orange simple:text-base">
                      {s.num}
                    </span>
                    <Icon name={s.icon} size={17} className="shrink-0 text-ink/35 simple:hidden" />
                    <span className="min-w-0 truncate text-sm font-700 simple:text-base">{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Community strip — the early, soft ask. Value is still free below it. */}
        <div className="mx-auto w-full max-w-4xl px-5 pb-4 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-ink p-5 text-white sm:p-7">
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
              <div className="pointer-events-none absolute -top-14 end-0 h-40 w-40 rounded-full bg-orange/25 blur-3xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed text-white/80 sm:text-base simple:text-lg simple:text-white/90">{c.teaser.text}</p>
                  <ul className="mt-3 simple:hidden flex flex-wrap gap-x-4 gap-y-1.5">
                    {c.teaser.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-1.5 text-xs font-700 text-white/65 sm:text-sm"
                      >
                        <Icon name="check" size={13} className="text-orange" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <CommunityLink
                  href={url}
                  className="btn-lift inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-orange px-5 py-3.5 font-display font-700 text-white hover:bg-orange-deep"
                >
                  {c.teaser.button}
                  <Icon name="arrow" size={18} className="rtl:-scale-x-100" />
                </CommunityLink>
              </div>
            </div>
          </Reveal>
        </div>

        {c.sections.map((s) => (
          <PlanSectionView key={s.num} s={s} lang={lang} communityUrl={url} />
        ))}
      </main>

      <footer className="border-t border-ink/8 py-9">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3 px-5 text-sm text-foreground/50 sm:px-8">
          <CommunityLink
            href={url}
            className="font-700 text-orange transition-colors hover:text-orange-deep"
          >
            {c.footerCta}
          </CommunityLink>
          <span>© 2026 Leads Alchemy</span>
        </div>
      </footer>
    </div>
  );
}
