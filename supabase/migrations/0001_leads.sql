-- ============================================================
-- Lead capture table for the landing page lead magnet.
-- Run this in the Supabase SQL editor (or via the CLI) after
-- creating your project.
-- ============================================================

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  company_url text,
  lang        text,
  created_at  timestamptz not null default now()
);

-- Helpful for sorting/exporting the newest leads first.
create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Enable Row Level Security. We deliberately add NO policies:
-- inserts happen only through the server-side route handler using the
-- service-role key (which bypasses RLS). The public anon key can neither
-- read nor write this table directly.
alter table public.leads enable row level security;
