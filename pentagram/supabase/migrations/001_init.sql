-- ============================================================
-- Pentagram Interiors — Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLE: contacts
-- Stores contact form submissions from the website
-- ============================================================
create table if not exists public.contacts (
  id          uuid primary key default uuid_generate_v4(),
  first_name  text not null,
  last_name   text not null,
  email       text not null,
  phone       text not null,
  interest    text,
  message     text,
  status      text not null default 'new',   -- new | reviewed | converted | closed
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Index for quick status filtering
create index if not exists contacts_status_idx on public.contacts(status);
create index if not exists contacts_created_at_idx on public.contacts(created_at desc);

-- ============================================================
-- TABLE: estimates
-- Stores estimate calculator submissions
-- ============================================================
create table if not exists public.estimates (
  id              uuid primary key default uuid_generate_v4(),
  name            text not null,
  email           text not null,
  phone           text not null,
  property_type   text,
  area_sqft       numeric,
  rooms           text[],            -- array of selected rooms
  design_style    text,
  package_tier    text,
  timeline        text,
  message         text,
  total_estimate  numeric,
  status          text not null default 'new',   -- new | quoted | converted | closed
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Index for quick status filtering
create index if not exists estimates_status_idx on public.estimates(status);
create index if not exists estimates_created_at_idx on public.estimates(created_at desc);

-- ============================================================
-- AUTO-UPDATE: updated_at trigger
-- ============================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists contacts_updated_at on public.contacts;
create trigger contacts_updated_at
  before update on public.contacts
  for each row execute function public.set_updated_at();

drop trigger if exists estimates_updated_at on public.estimates;
create trigger estimates_updated_at
  before update on public.estimates
  for each row execute function public.set_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.contacts  enable row level security;
alter table public.estimates enable row level security;

-- Allow inserts from anonymous/authenticated users (public form submissions)
create policy "Allow public inserts on contacts"
  on public.contacts for insert
  to anon, authenticated
  with check (true);

create policy "Allow public inserts on estimates"
  on public.estimates for insert
  to anon, authenticated
  with check (true);

-- Only service role (admin) can read / update / delete
-- (Managed via service role key in server actions — no additional policy needed)
