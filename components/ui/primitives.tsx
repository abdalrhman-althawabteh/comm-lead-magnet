"use client";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "btn-lift inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-display font-700 text-base cursor-pointer select-none whitespace-nowrap";
  const styles =
    variant === "primary"
      ? "bg-orange text-white hover:bg-orange-deep shadow-[0_12px_26px_-12px_rgba(242,98,42,0.95)]"
      : "bg-white text-ink ring-2 ring-ink/85 hover:bg-ink hover:text-white";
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
      className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-700 ring-2 ring-ink/15 ${className}`}
    >
      {children}
    </span>
  );
}

export function ToolPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono-tech inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-sm font-500 text-ink/80 ring-1 ring-ink/15">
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
        <span className="font-mono-tech text-sm font-500 uppercase tracking-[0.18em] text-orange">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.9rem] font-800 leading-[1.1] tracking-tight max-w-3xl">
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
