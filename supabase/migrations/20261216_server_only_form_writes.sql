-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Closes direct writes to the public form tables with the anon key.
-- After this, forms work only through the site's server actions, which use
-- SUPABASE_SERVICE_ROLE_KEY. Set that variable in Vercel before running this.

drop policy if exists "anyone can submit" on public.story_submissions;
drop policy if exists "anyone can request" on public.sponsor_requests;
drop policy if exists "anyone can subscribe" on public.newsletter;

-- The site is for founders aged 18–26. NOT VALID keeps any older rows as they are.
alter table public.story_submissions drop constraint if exists story_submissions_age_check;
alter table public.story_submissions
  add constraint story_submissions_age_check check (age between 18 and 26) not valid;
