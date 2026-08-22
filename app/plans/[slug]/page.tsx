import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PLANS, PLAN_SLUGS } from "@/lib/plans";
import { PlanPage } from "@/components/plan/PlanPage";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PLAN_SLUGS.map((slug) => ({ slug }));
}

// The whole job of this URL is to be pasted into a DM — the OG preview matters.
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const plan = PLANS[slug];
  if (!plan) return {};

  const { metaTitle, metaDescription } = plan.ar;
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: `/plans/${slug}` },
    openGraph: {
      type: "article",
      title: metaTitle,
      description: metaDescription,
      url: `/plans/${slug}`,
      images: ["/logo.png"],
    },
    twitter: { card: "summary_large_image", title: metaTitle, description: metaDescription },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const plan = PLANS[slug];
  if (!plan) notFound();

  return <PlanPage plan={plan} />;
}
