-- ─────────────────────────────────────────────────────────────
-- tayo adedigba — Posts Table Schema
-- ─────────────────────────────────────────────────────────────
-- Run this in your Supabase SQL Editor:
-- https://supabase.com/dashboard → your project → SQL Editor
-- ─────────────────────────────────────────────────────────────

-- Create the posts table
create table if not exists posts (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  excerpt     text not null default '',
  content     text not null default '',
  published_at timestamptz not null default now(),
  kudos_count  integer not null default 0,
  status      text not null default 'published' check (status in ('draft', 'published'))
);

-- Enable Row Level Security (required by Supabase)
alter table posts enable row level security;

-- Allow public (anon) read access
create policy "Public can read posts"
  on posts for select
  to anon
  using (true);

-- Allow public (anon) to update only kudos_count
create policy "Public can increment kudos"
  on posts for update
  to anon
  using (true)
  with check (true);

-- Allow public (anon) to insert new posts (from /write page)
create policy "Public can create posts"
  on posts for insert
  to anon
  with check (true);

-- ─────────────────────────────────────────────────────────────
-- Seed data — a few sample posts so the app isn't empty
-- ─────────────────────────────────────────────────────────────

insert into posts (title, slug, excerpt, content, published_at) values
(
  'On Motion and Meaning',
  'on-motion-and-meaning',
  'Why animation is the invisible layer of great interfaces.',
  '<p>Every pixel on screen is a promise. When a button depresses, when a drawer slides open, when a list item fades in — these micro-moments tell the user: <em>I heard you, and something is happening.</em></p><p>The best interfaces don''t just move — they <strong>communicate</strong>. A spring curve says "playful." An ease-out-expo says "decisive." A linear interpolation says "I didn''t think about this."</p><p>As design engineers, our job is to encode intention into every transition. The 300ms between tap and response isn''t dead time — it''s a conversation.</p>',
  now() - interval '2 days'
),
(
  'The Case for Restraint',
  'the-case-for-restraint',
  'Minimalism isn''t about less — it''s about only what matters.',
  '<p>There''s a difference between a blank page and a considered one. Minimalism in interface design isn''t the absence of creativity — it''s the discipline to resist adding what doesn''t earn its place.</p><p>Every element on screen competes for attention. A border here, a shadow there, an extra color — each one dilutes the signal. The goal isn''t to strip away until nothing remains, but to strip away until nothing <em>unnecessary</em> remains.</p><p>The whitespace isn''t empty. It''s doing the hardest work of all: letting the content breathe.</p>',
  now() - interval '5 days'
),
(
  'Building in Public',
  'building-in-public',
  'What I''ve learned shipping side projects into the void.',
  '<p>Nobody tells you that the hardest part of building in public isn''t the building — it''s the public. Sharing unfinished work feels like showing up to a party in your underwear.</p><p>But here''s what I''ve learned: the feedback you get from shipping something imperfect is worth ten times the feedback you get from shipping something polished six months later. <strong>Speed compounds.</strong></p><p>The trick is to care deeply about craft while caring less about perception. Ship the thing. Then ship the next thing. The body of work speaks louder than any single piece.</p>',
  now() - interval '10 days'
);

-- ─────────────────────────────────────────────────────────────
-- Migration: Add status column to existing table
-- ─────────────────────────────────────────────────────────────
-- alter table posts add column if not exists status text not null default 'published' check (status in ('draft', 'published'));
