import type { Metadata } from "next";
import Link from "next/link";
import { PLANS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "الخطط — Leads Alchemy",
  description: "كل الخطط والخرائط العملية بمكان واحد.",
};

// ponytail: Arabic only — this page only exists so a trimmed /plans URL doesn't 404.
// Give it the language toggle when someone actually lands here in English.
export default function PlansIndex() {
  const plans = Object.values(PLANS);

  return (
    <main dir="rtl" className="flex-1 bg-grid">
      <div className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8">
        <h1 className="font-display text-3xl font-800 tracking-tight sm:text-4xl">الخطط</h1>
        <p className="mt-2 text-foreground/65">كل خطة هي خريطة عملية كاملة — مجانية بالكامل.</p>

        <div className="mt-10 flex flex-col gap-4">
          {plans.map((p) => (
            <Link
              key={p.slug}
              href={`/plans/${p.slug}`}
              className="group rounded-3xl bg-card p-6 ring-2 ring-ink/10 transition-all hover:-translate-y-1 hover:ring-orange/40 hover:shadow-soft"
            >
              <span className="font-mono-tech text-sm font-500 uppercase tracking-[0.18em] text-orange">
                {p.ar.eyebrow}
              </span>
              <h2 className="mt-1 font-display text-xl font-800 leading-snug sm:text-2xl">
                {p.ar.metaTitle}
              </h2>
              <p className="mt-2 text-foreground/65">{p.ar.metaDescription}</p>
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-sm font-700 text-foreground/50 transition-colors hover:text-orange"
        >
          ← الرئيسية
        </Link>
      </div>
    </main>
  );
}
