-- Optional cross-device profile storage for Music Instructor.
-- Run this once in your Supabase project's SQL Editor. Never use a service-role key in the app.
create table if not exists public.player_profiles (
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_id text not null,
  profile_name text not null check (char_length(profile_name) between 1 and 36),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, profile_id)
);

alter table public.player_profiles enable row level security;

create policy "Players read their own profiles"
on public.player_profiles for select to authenticated
using (auth.uid() = user_id);

create policy "Players create their own profiles"
on public.player_profiles for insert to authenticated
with check (auth.uid() = user_id);

create policy "Players update their own profiles"
on public.player_profiles for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Players delete their own profiles"
on public.player_profiles for delete to authenticated
using (auth.uid() = user_id);

grant select, insert, update, delete on public.player_profiles to authenticated;
