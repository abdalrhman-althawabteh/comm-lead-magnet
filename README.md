# Leads Alchemy — Lead Magnet Landing Page

A bilingual (Arabic RTL ⇄ English LTR) landing page that sells an AI agency's
services and captures leads in exchange for a free PDF. Built with **Next.js 16 (App
Router) + Tailwind CSS v4 + Supabase**.

Design: refined **orange / ink / cream** with a subtle grid texture, outline buttons,
custom outline line-icons (no emojis), and a hero browser-window mockup.

## Features

- Refined orange/ink/cream design with grid texture and custom outline icons
- **Language toggle** — swaps all copy and flips RTL/LTR. Preference saved.
- **Lead capture modal** (Name, Email, Company/Website/Social link) on every CTA
- Delivers a PDF after submission (placeholder included for testing)
- **Supabase-ready** — server-side insert with the service-role key (kept secret)
- Works **before** Supabase is set up (dev fallback still serves the PDF)

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

The page is fully usable immediately — submitting the form serves the PDF even without
Supabase configured (a warning is logged server-side).

## Editing content

All copy (both languages) lives in **`lib/content.ts`** — one `en` object and one `ar`
object. Components are purely presentational and read from there.

- Brand name: `BRAND` constant in `lib/content.ts` (and the logo text in `Navbar.tsx` /
  `Footer.tsx`).
- Sections, cards, pricing, testimonials, stats — all in `content.ts`.

## Swapping the PDF

Replace `public/lead-magnet.pdf` with your real file (keep the same name), **or** point
`NEXT_PUBLIC_PDF_PATH` in `.env.local` to a different path/URL (e.g. a Supabase Storage
public URL).

## Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run the SQL in **`supabase/migrations/0001_leads.sql`** (SQL Editor, or `supabase db push`).
3. Copy your keys into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (Settings → API → service_role — **secret**)
4. Restart `npm run dev`. New submissions now insert rows into `public.leads`.
5. For production, set `REQUIRE_SUPABASE=1` so a failed insert blocks the download
   (disables the dev fallback).

### Why server-side?

The form POSTs to `app/api/lead/route.ts`, which inserts using the **service-role** key on
the server. The key is never shipped to the browser, and the `leads` table has RLS enabled
with no public policies — so the anon key can't read or write it directly. Email delivery
or rate-limiting can be added in that route later without touching the UI.

## Project structure

```
app/
  layout.tsx          # fonts (Fredoka/Nunito + Cairo for Arabic), LanguageProvider
  page.tsx            # assembles all sections
  globals.css         # design tokens, palette, animations
  api/lead/route.ts   # POST: validate (zod) + insert to Supabase
components/
  LanguageProvider.tsx  # lang state + dir flip + global lead-modal mount
  LeadModal.tsx         # the capture form + PDF download trigger
  Navbar, Hero, Services, HowItWorks, CaseStudies, TechStack,
  Testimonials, Pricing, StatsBand, FinalCTA, Footer
  ui/primitives.tsx     # Button, Pill, Section, SectionHeading, accent maps
lib/
  content.ts            # EN + AR copy dictionary (edit here)
  supabase/server.ts    # service-role client (server-only)
supabase/migrations/    # leads table + RLS
public/lead-magnet.pdf  # placeholder deliverable
```

## Deploy

Deploy to **Vercel**. Add the same env vars in the Vercel project settings. Set
`REQUIRE_SUPABASE=1` for production.
