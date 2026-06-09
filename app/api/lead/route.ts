import { NextResponse } from "next/server";
import { z } from "zod";
import { getServiceClient, isSupabaseConfigured } from "@/lib/supabase/server";

// Validate the incoming lead. `company_url` is optional; we normalize bare
// domains to https:// so "company.com" is accepted.
const LeadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Invalid email").max(160),
  company_url: z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => (v ? (v.includes("://") ? v : `https://${v}`) : null))
    .refine((v) => {
      if (!v) return true;
      try {
        new URL(v);
        return true;
      } catch {
        return false;
      }
    }, "Invalid URL"),
  lang: z.enum(["en", "ar"]).optional(),
});

// Set to "1" in production to force a successful DB insert (no fallback).
const REQUIRE_SUPABASE = process.env.REQUIRE_SUPABASE === "1";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(json);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? "Invalid input";
    return NextResponse.json({ ok: false, error: msg }, { status: 422 });
  }

  const { name, email, company_url, lang } = parsed.data;

  // Before the Supabase project exists, allow the download flow to work so the
  // page is fully testable. Flip REQUIRE_SUPABASE=1 in prod to disable this.
  if (!isSupabaseConfigured()) {
    if (REQUIRE_SUPABASE) {
      return NextResponse.json(
        { ok: false, error: "Lead capture is not configured yet." },
        { status: 503 }
      );
    }
    console.warn("[lead] Supabase not configured — skipping insert (dev fallback).", {
      name,
      email,
      company_url,
    });
    return NextResponse.json({ ok: true, stored: false });
  }

  const supabase = getServiceClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Server misconfiguration" }, { status: 500 });
  }

  const { error } = await supabase
    .from("leads")
    .insert({ name, email, company_url, lang: lang ?? null });
  if (error) {
    console.error("[lead] insert failed:", error.message);
    return NextResponse.json(
      { ok: false, error: "Could not save your details. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, stored: true });
}
