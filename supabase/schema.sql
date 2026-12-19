-- ByFounder schema. Run in Supabase: SQL Editor -> New query -> paste -> Run.

-- Memberships, written only by the Paddle webhook (service role).
create table if not exists public.subscriptions (
  id text primary key,                       -- Paddle subscription id (sub_...)
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id text,                          -- Paddle customer id (ctm_...)
  status text not null,                      -- active, trialing, past_due, paused, canceled
  plan text not null check (plan in ('month','year')),
  price_id text,
  current_period_end timestamptz,
  cancel_url text,
  update_url text,
  updated_at timestamptz not null default now()
);
create index if not exists subscriptions_user_idx on public.subscriptions(user_id);
alter table public.subscriptions enable row level security;
drop policy if exists "read own subscription" on public.subscriptions;
create policy "read own subscription" on public.subscriptions
  for select to authenticated using (auth.uid() = user_id);

-- Public form tables (story_submissions, sponsor_requests, newsletter):
-- RLS is on and there are no policies, so the anon and authenticated keys can
-- neither read nor write them. The site writes through server actions with the
-- service-role key (app/actions.ts), after the honeypot and validation run.

-- Story submissions from founders.
create table if not exists public.story_submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 120),
  age int check (age between 18 and 26),
  what text not null check (char_length(what) <= 300),
  category text check (char_length(category) <= 40),
  mrr int check (mrr >= 0),
  stack text check (char_length(stack) <= 300),
  channel text check (char_length(channel) <= 2000),
  contact text not null check (char_length(contact) <= 200),
  user_id uuid references auth.users(id) on delete set null
);
alter table public.story_submissions enable row level security;
drop policy if exists "anyone can submit" on public.story_submissions;

-- Sponsor requests.
create table if not exists public.sponsor_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  company text not null check (char_length(company) <= 120),
  website text check (char_length(website) <= 300),
  email text not null check (char_length(email) <= 200),
  package text check (char_length(package) <= 80),
  message text check (char_length(message) <= 2000)
);
alter table public.sponsor_requests enable row level security;
drop policy if exists "anyone can request" on public.sponsor_requests;

-- Newsletter.
create table if not exists public.newsletter (
  email text primary key check (char_length(email) <= 200),
  created_at timestamptz not null default now(),
  source text
);
alter table public.newsletter enable row level security;
drop policy if exists "anyone can subscribe" on public.newsletter;
