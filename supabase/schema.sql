-- Idriss Immo : base de données vide (v0)
-- À exécuter une seule fois : Supabase > SQL Editor > New query > coller > Run.

create extension if not exists pgcrypto;

-- 1) Administrateurs (vous seul)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2) Annonces
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'draft' check (status in ('draft','published','closed')),
  deal text not null check (deal in ('rent','sale')),
  city text not null,
  city_ar text,
  neighborhood_fr text,
  neighborhood_ar text,
  rooms int check (rooms >= 1),
  surface_m2 numeric check (surface_m2 > 0),
  price_da bigint not null check (price_da >= 0),
  title_fr text,
  title_ar text,
  description_fr text,
  description_ar text,
  doc_deed boolean not null default false,       -- acte de propriété contrôlé
  doc_land_book boolean not null default false,  -- livret foncier contrôlé
  doc_visit boolean not null default false,      -- visite sur place faite
  photos text[] not null default '{}',
  video_url text,
  whatsapp text
);

create index if not exists listings_status_created_idx on public.listings (status, created_at desc);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;

drop trigger if exists listings_touch on public.listings;
create trigger listings_touch before update on public.listings
for each row execute function public.touch_updated_at();

-- 3) Droits (Row Level Security)
alter table public.admins enable row level security;
alter table public.listings enable row level security;

drop policy if exists "admin lit sa ligne" on public.admins;
create policy "admin lit sa ligne" on public.admins
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "tout le monde lit les annonces publiées" on public.listings;
create policy "tout le monde lit les annonces publiées" on public.listings
  for select to anon, authenticated using (status = 'published');

drop policy if exists "admin gère les annonces" on public.listings;
create policy "admin gère les annonces" on public.listings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Droits d'accès aux tables (les règles ci-dessus restent obligatoires)
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant select on public.listings to anon, authenticated;
grant insert, update, delete on public.listings to authenticated;
grant select on public.admins to authenticated;

-- 4) Stockage des photos et vidéos (public en lecture, écriture réservée à l'admin)
insert into storage.buckets (id, name, public)
values ('listings', 'listings', true)
on conflict (id) do nothing;

drop policy if exists "lecture publique des médias" on storage.objects;
create policy "lecture publique des médias" on storage.objects
  for select to anon, authenticated using (bucket_id = 'listings');

drop policy if exists "admin ajoute des médias" on storage.objects;
create policy "admin ajoute des médias" on storage.objects
  for insert to authenticated with check (bucket_id = 'listings' and public.is_admin());

drop policy if exists "admin modifie des médias" on storage.objects;
create policy "admin modifie des médias" on storage.objects
  for update to authenticated using (bucket_id = 'listings' and public.is_admin());

drop policy if exists "admin supprime des médias" on storage.objects;
create policy "admin supprime des médias" on storage.objects
  for delete to authenticated using (bucket_id = 'listings' and public.is_admin());

-- 5) Vous déclarer administrateur
-- D'abord : Authentication > Users > Add user (votre email + mot de passe).
-- Puis remplacez l'adresse ci-dessous et exécutez cette ligne :
-- insert into public.admins (user_id) select id from auth.users where email = 'VOTRE_EMAIL@exemple.com';
