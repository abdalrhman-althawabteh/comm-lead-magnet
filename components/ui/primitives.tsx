"use client";

import type { AccentKey } from "@/lib/content";

/* Accent → tailwind-ish color maps (kept here so every component is consistent). */
export const accentBg: Record<AccentKey, string> = {
  orange: "bg-peach-soft",
  mint: "bg-mint-soft",
  sky: "bg-sky-soft",
  lavender: "bg-lavender-soft",
  pink: "bg-pink-soft",
  yellow: "bg-yellow-soft",
};

export const accentText: Record<AccentKey, string> = {
  orange: "text-orange-deep",
  mint: "text-mint",
  sky: "text-sky",
  lavender: "text-lavender",
  pink: "text-pink",
  yellow: "text-orange-deep",
};

export const accentRing: Record<AccentKey, string> = {
  orange: "ring-orange/35",
  mint: "ring-mint/35",
  sky: "ring-sky/35",
  lavender: "ring-lavender/35",
  pink: "ring-pink/35",
  yellow: "ring-yellow/45",
};

export const accentSolid: Record<AccentKey, string> = {
  orange: "bg-orange",
  mint: "bg-mint",
  sky: "bg-sky",
  lavender: "bg-lavender",
  pink: "bg-pink",
  yellow: "bg-yellow",
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "white";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "btn-lift inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display font-600 text-base cursor-pointer select-none whitespace-nowrap";
  const styles =
    variant === "primary"
      ? "bg-orange text-white shadow-[0_10px_24px_-8px_rgba(255,122,61,0.9)] hover:bg-orange-deep"
      : variant === "white"
        ? "bg-white text-foreground ring-2 ring-border-soft hover:ring-orange/50"
        : "bg-white/70 text-foreground ring-2 ring-border-soft hover:bg-white";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}

export function Pill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-700 ring-2 ring-border-soft shadow-soft ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-start items-start";
  return (
    <div className={`flex flex-col gap-3 ${alignCls} mb-12`}>
      {eyebrow && (
        <span className="font-display text-orange-deep text-lg font-600">{eyebrow}</span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-700 leading-tight max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-foreground/65 text-base sm:text-lg max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
