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

## Plan pages — `/plans/<slug>`

Free roadmap pages used as lead magnets. Each video gets one permanent URL to DM to
viewers, e.g. **`abdelthawab.com/plans/ai-agency`**. Arabic RTL by default (the audience);
the language toggle still switches to English. Ungated on purpose — the community is sold
only in the last section.

### Adding a new plan

1. Copy `lib/plans/ai-agency.ts` to `lib/plans/<your-slug>.ts`. Change `slug` at the
   bottom — that string becomes the URL: `/plans/<your-slug>`.
2. Write the `ar` and `en` copy. Every section is one entry in `sections[]`.
3. Register it in `lib/plans/index.ts`:

   ```ts
   import { yourPlan } from "./your-slug";
   export const PLANS: Record<string, Plan> = {
     [aiAgency.slug]: aiAgency,
     [yourPlan.slug]: yourPlan,   // <- one line
   };
   ```

That's it — the route, the renderers, the progress rail, the OG metadata and the `/plans`
index all pick it up automatically.

### Section types

Each section declares a `kind` that decides how it renders (see `lib/plans/types.ts`):

| `kind` | Renders |
|---|---|
| `cards` | Service/option cards with buyer, problem, result, demo, pitch |
| `scorecard` | Interactive 1–5 scorecard with a live total and a verdict |
| `framework` | A rule callout, an `A → B → C` flow, an example, a copyable prompt |
| `template` | A fill-in template (`[slots]` highlight automatically) plus a wrong/right pair |
| `tracker` | Quota tiles and a table the reader can download as CSV |
| `scripts` | An anti-example plus copyable scripts, each with a "why it works" note |
| `days` | A checkable day-by-day list with a progress bar |
| `cta` | The dark community panel — the only sell on the page |

Mix and reuse them freely; a plan doesn't need all eight. If a new plan needs a shape none
of these cover, add a `kind` — don't turn this into a block editor.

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
  plans/page.tsx      # index of all plan pages
  plans/[slug]/       # the plan pages themselves
components/
  LanguageProvider.tsx  # lang state + dir flip + global lead-modal mount
  LeadModal.tsx         # the capture form + PDF download trigger
  Navbar, Hero, Services, HowItWorks, CaseStudies, TechStack,
  Testimonials, Pricing, StatsBand, FinalCTA, Footer
  ui/primitives.tsx     # Button, Pill, Section, SectionHeading, accent maps
  plan/                 # plan-page shell, section renderers, interactive widgets
lib/
  content.ts            # EN + AR copy dictionary for the home page (edit here)
  plans/                # one file per plan + the slug registry
  supabase/server.ts    # service-role client (server-only)
supabase/migrations/    # leads table + RLS
public/lead-magnet.pdf  # placeholder deliverable
```

## Deploy

Deploy to **Vercel**. Add the same env vars in the Vercel project settings. Set
`REQUIRE_SUPABASE=1` for production.
