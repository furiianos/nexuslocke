-- NexusLocke / Supabase
-- À exécuter une seule fois dans Supabase > SQL Editor.
-- Toutes les opérations sensibles restent côté base de données (RLS + RPC).

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.player_stats (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  total_runs integer not null default 0 check (total_runs >= 0),
  max_lp integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.player_roster (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  champion_id text not null,
  acquired_from uuid references public.profiles(id) on delete set null,
  acquired_at timestamptz not null default now(),
  unique (user_id, champion_id)
);

create table if not exists public.player_inventory (
  user_id uuid not null references public.profiles(id) on delete cascade,
  item_key text not null,
  quantity integer not null default 0 check (quantity >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_key)
);

create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  rounds_reached integer not null default 0 check (rounds_reached >= 0),
  lp integer not null default 0,
  victory boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.player_presence (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  is_online boolean not null default false,
  last_seen_at timestamptz not null default now()
);

create table if not exists public.rival_challenges (
  id uuid primary key default gen_random_uuid(),
  challenger_id uuid not null references public.profiles(id) on delete cascade,
  opponent_id uuid not null references public.profiles(id) on delete cascade,
  round_number integer not null check (round_number > 0 and round_number % 10 = 0),
  status text not null default 'pending' check (status in ('pending','accepted','completed','declined','expired')),
  winner_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  check (challenger_id <> opponent_id)
);

-- Création du profil et des lignes de statistiques à l'inscription.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  desired_name text;
begin
  desired_name := coalesce(
    nullif(new.raw_user_meta_data ->> 'username', ''),
    split_part(coalesce(new.email, 'joueur'), '@', 1)
  );
  insert into public.profiles (id, username)
  values (new.id, left(desired_name, 24))
  on conflict (id) do nothing;

  insert into public.player_stats (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_nexuslocke on auth.users;
create trigger on_auth_user_created_nexuslocke
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Vue publique destinée aux classements. Les profils et statistiques exposés
-- ne contiennent aucune adresse e-mail ni donnée privée.
create or replace view public.public_leaderboard
with (security_invoker = true)
as
select
  p.id as user_id,
  p.username,
  coalesce(s.total_runs, 0) as total_runs,
  coalesce(s.max_lp, 0) as max_lp,
  count(distinct r.champion_id)::integer as unique_champions
from public.profiles p
left join public.player_stats s on s.user_id = p.id
left join public.player_roster r on r.user_id = p.id
group by p.id, p.username, s.total_runs, s.max_lp;

alter table public.profiles enable row level security;
alter table public.player_stats enable row level security;
alter table public.player_roster enable row level security;
alter table public.player_inventory enable row level security;
alter table public.runs enable row level security;
alter table public.player_presence enable row level security;
alter table public.rival_challenges enable row level security;

-- Lecture publique des profils et des données de classement.
drop policy if exists "profiles are publicly readable" on public.profiles;
create policy "profiles are publicly readable"
on public.profiles for select using (true);

drop policy if exists "stats are publicly readable" on public.player_stats;
create policy "stats are publicly readable"
on public.player_stats for select using (true);

drop policy if exists "rosters are publicly readable" on public.player_roster;
create policy "rosters are publicly readable"
on public.player_roster for select using (true);

-- Un joueur ne peut modifier que ses propres données.
drop policy if exists "players manage own profile" on public.profiles;
create policy "players manage own profile"
on public.profiles for update to authenticated
using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "players read own inventory" on public.player_inventory;
create policy "players read own inventory"
on public.player_inventory for select to authenticated using (auth.uid() = user_id);

drop policy if exists "players read own runs" on public.runs;
create policy "players read own runs"
on public.runs for select to authenticated using (auth.uid() = user_id);

drop policy if exists "players insert own runs" on public.runs;
create policy "players insert own runs"
on public.runs for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "players read presence" on public.player_presence;
create policy "players read presence"
on public.player_presence for select to authenticated using (true);

drop policy if exists "players manage own presence" on public.player_presence;
create policy "players manage own presence"
on public.player_presence for all to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "participants read rival challenges" on public.rival_challenges;
create policy "participants read rival challenges"
on public.rival_challenges for select to authenticated
using (auth.uid() = challenger_id or auth.uid() = opponent_id);

drop policy if exists "players create own rival challenges" on public.rival_challenges;
create policy "players create own rival challenges"
on public.rival_challenges for insert to authenticated
with check (auth.uid() = challenger_id);

-- Aucun INSERT/UPDATE direct sur l'inventaire ou les rosters depuis le navigateur.
-- La Queue de Neeko est exécutée par cette fonction transactionnelle.
create or replace function public.use_neeko_tail(
  p_opponent_id uuid,
  p_champion_id text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
begin
  if actor_id is null then
    raise exception 'Authentification requise.';
  end if;
  if p_opponent_id = actor_id then
    raise exception 'Choisis le roster d’un autre joueur.';
  end if;
  if p_champion_id is null or length(trim(p_champion_id)) = 0 then
    raise exception 'Champion invalide.';
  end if;

  -- Verrouille la ligne d'inventaire pour empêcher la double consommation.
  perform 1
  from public.player_inventory
  where user_id = actor_id and item_key = 'neekoTail' and quantity > 0
  for update;

  if not found then
    raise exception 'Aucune Queue de Neeko disponible.';
  end if;

  if not exists (
    select 1 from public.player_roster
    where user_id = p_opponent_id and champion_id = p_champion_id
  ) then
    raise exception 'Ce champion ne figure pas dans le roster adverse.';
  end if;

  if exists (
    select 1 from public.player_roster
    where user_id = actor_id and champion_id = p_champion_id
  ) then
    raise exception 'Ce champion est déjà dans ton roster.';
  end if;

  update public.player_inventory
  set quantity = quantity - 1, updated_at = now()
  where user_id = actor_id and item_key = 'neekoTail';

  insert into public.player_roster (user_id, champion_id, acquired_from)
  values (actor_id, p_champion_id, p_opponent_id);
end;
$$;

revoke all on function public.use_neeko_tail(uuid, text) from public;
grant execute on function public.use_neeko_tail(uuid, text) to authenticated;

-- Realtime : activer player_presence et rival_challenges dans
-- Database > Publications > supabase_realtime si l'interface le demande.

-- Privilèges SQL (complètent les politiques RLS ci-dessus).
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.player_stats, public.player_roster to anon, authenticated;
grant select on public.public_leaderboard to anon, authenticated;
grant update (username, avatar_url) on public.profiles to authenticated;
grant select on public.player_inventory to authenticated;
grant select, insert on public.runs to authenticated;
grant select, insert, update, delete on public.player_presence to authenticated;
grant select, insert on public.rival_challenges to authenticated;
