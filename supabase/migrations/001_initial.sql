-- Eclipseven · Esquema inicial
-- Ejecutar en el SQL Editor de Supabase

create extension if not exists "uuid-ossp";

-- Configuración de la app (una sola fila)
create table if not exists public.app_config (
  id int primary key default 1 check (id = 1),
  unlocked boolean not null default false,
  first_opened_at timestamptz,
  updated_at timestamptz default now()
);

insert into public.app_config (id, unlocked) values (1, false)
on conflict (id) do nothing;

-- Perfiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text check (role in ('salome', 'yo')) not null,
  avatar_url text,
  created_at timestamptz default now()
);

-- Diario / Timeline
create table if not exists public.diary_entries (
  id uuid primary key default uuid_generate_v4(),
  month text not null,
  title text,
  content text,
  author_id uuid references public.profiles(id),
  media_urls text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- "Abre esto cuando..."
create table if not exists public.open_when (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text not null,
  is_opened boolean default false,
  opened_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

-- Reacciones
create table if not exists public.reactions (
  id uuid primary key default uuid_generate_v4(),
  from_user uuid references public.profiles(id),
  emoji text not null,
  message text,
  created_at timestamptz default now()
);

-- Bucket de Storage
insert into storage.buckets (id, name, public)
values ('diary-media', 'diary-media', false)
on conflict (id) do nothing;

-- ======================
-- RLS
-- ======================

alter table public.app_config enable row level security;
alter table public.profiles enable row level security;
alter table public.diary_entries enable row level security;
alter table public.open_when enable row level security;
alter table public.reactions enable row level security;

-- app_config: lectura pública (necesaria para UnlockScreen antes del login)
drop policy if exists "Authenticated can read config" on public.app_config;
drop policy if exists "Anyone can read unlock status" on public.app_config;
create policy "Anyone can read unlock status"
  on public.app_config for select
  using (true);

drop policy if exists "Only me can unlock" on public.app_config;
create policy "Only me can unlock"
  on public.app_config for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'yo'
    )
  );

-- Profiles
drop policy if exists "Users can view all profiles" on public.profiles;
create policy "Users can view all profiles"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid());

-- Diary
drop policy if exists "Authenticated can read diary" on public.diary_entries;
create policy "Authenticated can read diary"
  on public.diary_entries for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can insert diary" on public.diary_entries;
create policy "Authenticated can insert diary"
  on public.diary_entries for insert
  to authenticated
  with check (author_id = auth.uid());

drop policy if exists "Author can update own entries" on public.diary_entries;
create policy "Author can update own entries"
  on public.diary_entries for update
  to authenticated
  using (author_id = auth.uid());

-- Open When
drop policy if exists "Authenticated can read open_when" on public.open_when;
create policy "Authenticated can read open_when"
  on public.open_when for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can insert open_when" on public.open_when;
create policy "Authenticated can insert open_when"
  on public.open_when for insert
  to authenticated
  with check (created_by = auth.uid());

drop policy if exists "Anyone authenticated can mark as opened" on public.open_when;
create policy "Anyone authenticated can mark as opened"
  on public.open_when for update
  to authenticated
  using (true);

-- Reactions
drop policy if exists "Authenticated can read reactions" on public.reactions;
create policy "Authenticated can read reactions"
  on public.reactions for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can insert reactions" on public.reactions;
create policy "Authenticated can insert reactions"
  on public.reactions for insert
  to authenticated
  with check (from_user = auth.uid());

-- Storage
drop policy if exists "Authenticated can upload diary media" on storage.objects;
create policy "Authenticated can upload diary media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'diary-media');

drop policy if exists "Authenticated can view diary media" on storage.objects;
create policy "Authenticated can view diary media"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'diary-media');
