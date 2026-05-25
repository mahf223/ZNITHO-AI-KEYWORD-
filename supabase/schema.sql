-- Znitho Keywords AI - Database Schema
-- Run this SQL in your Supabase SQL editor to set up the database

-- =====================
-- profiles
-- =====================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'premium')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- =====================
-- searches (history)
-- =====================
create table if not exists public.searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  keyword text not null,
  result_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.searches enable row level security;

create policy "Users can view their own searches"
  on public.searches for select
  using (auth.uid() = user_id);

create policy "Users can insert their own searches"
  on public.searches for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own searches"
  on public.searches for delete
  using (auth.uid() = user_id);

create index if not exists searches_user_id_created_at_idx
  on public.searches (user_id, created_at desc);

-- =====================
-- saved_keywords
-- =====================
create table if not exists public.saved_keywords (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  keyword text not null,
  category text,
  created_at timestamptz not null default now()
);

alter table public.saved_keywords enable row level security;

create policy "Users can manage their saved keywords"
  on public.saved_keywords for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- =====================
-- ai_generations
-- =====================
create table if not exists public.ai_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in ('blog_titles', 'outline', 'meta_description', 'faq')),
  input text not null,
  output jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.ai_generations enable row level security;

create policy "Users can manage their AI generations"
  on public.ai_generations for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- =====================
-- Auto-create profile on signup
-- =====================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
