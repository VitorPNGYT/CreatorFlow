-- CreatorFlow cloud sync schema
-- Run this in Supabase SQL Editor. Row Level Security is mandatory.
create table if not exists public.creatorflow_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.creatorflow_data enable row level security;
drop policy if exists "Users can read their own CreatorFlow data" on public.creatorflow_data;
drop policy if exists "Users can insert their own CreatorFlow data" on public.creatorflow_data;
drop policy if exists "Users can update their own CreatorFlow data" on public.creatorflow_data;
create policy "Users can read their own CreatorFlow data" on public.creatorflow_data for select using (auth.uid() = user_id);
create policy "Users can insert their own CreatorFlow data" on public.creatorflow_data for insert with check (auth.uid() = user_id);
create policy "Users can update their own CreatorFlow data" on public.creatorflow_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
