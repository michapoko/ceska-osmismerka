-- Česká osmisměrka – počáteční databázové schéma.
-- Public API obálky jsou SECURITY INVOKER. Privilegované helpery jsou
-- v neexponovaném schématu private, mají pevný search_path a kontrolují auth.uid().
-- Důležité: schéma private nesmí být přidáno do Supabase Data API Exposed schemas.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null,
  leaderboard_opt_in boolean not null default false,
  leaderboard_consent_at timestamptz,
  leaderboard_consent_withdrawn_at timestamptz,
  leaderboard_consent_version text,
  age_confirmed_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_nickname_format check (nickname ~ '^[A-Za-z0-9_]{3,20}$')
);
create unique index if not exists profiles_nickname_lower_uq on public.profiles (lower(nickname));

create table if not exists public.game_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id text not null,
  state jsonb not null,
  updated_at timestamptz not null default now()
);
create index if not exists game_sessions_user_updated_idx on public.game_sessions (user_id, updated_at desc);

create table if not exists public.level_results (
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id text not null,
  stars smallint not null check (stars between 1 and 3),
  mistakes integer not null check (mistakes >= 0),
  completed_at timestamptz not null default now(),
  primary key (user_id, level_id)
);

alter table public.profiles enable row level security;
alter table public.game_sessions enable row level security;
alter table public.level_results enable row level security;

drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "sessions_select_own" on public.game_sessions;
create policy "sessions_select_own" on public.game_sessions
  for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
revoke all on public.game_sessions from anon, authenticated;
grant select on public.game_sessions to authenticated;
revoke all on public.level_results from anon, authenticated;

-- Private privileged implementation. These functions are not in an exposed API schema.
create or replace function private.register_profile(
  p_nickname text, p_age_confirmed boolean, p_leaderboard_opt_in boolean default false
) returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_profile public.profiles;
  v_nickname text := pg_catalog.btrim(p_nickname);
begin
  if v_user_id is null then raise exception 'Přihlášení je povinné.'; end if;
  if p_age_confirmed is distinct from true then raise exception 'Pro cloudový účet je nutné potvrdit věk alespoň 15 let.'; end if;
  if v_nickname !~ '^[A-Za-z0-9_]{3,20}$' then raise exception 'Přezdívka musí mít 3–20 znaků.'; end if;

  insert into public.profiles(
    id, nickname, leaderboard_opt_in, leaderboard_consent_at,
    leaderboard_consent_withdrawn_at, leaderboard_consent_version, age_confirmed_at
  )
  values(
    v_user_id, v_nickname, coalesce(p_leaderboard_opt_in,false),
    case when coalesce(p_leaderboard_opt_in,false) then now() else null end,
    null,
    case when coalesce(p_leaderboard_opt_in,false) then 'leaderboard-v1' else null end,
    now()
  )
  on conflict (id) do update
    set nickname = excluded.nickname,
        leaderboard_opt_in = excluded.leaderboard_opt_in,
        leaderboard_consent_at = case
          when excluded.leaderboard_opt_in and not public.profiles.leaderboard_opt_in then now()
          else public.profiles.leaderboard_consent_at end,
        leaderboard_consent_withdrawn_at = case
          when excluded.leaderboard_opt_in then null
          when public.profiles.leaderboard_opt_in then now()
          else public.profiles.leaderboard_consent_withdrawn_at end,
        leaderboard_consent_version = case
          when excluded.leaderboard_opt_in then 'leaderboard-v1'
          else public.profiles.leaderboard_consent_version end,
        updated_at = now()
  returning * into v_profile;

  return v_profile;
end;
$$;

create or replace function private.update_profile_settings(
  p_nickname text, p_leaderboard_opt_in boolean
) returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_profile public.profiles;
  v_nickname text := pg_catalog.btrim(p_nickname);
begin
  if v_user_id is null then raise exception 'Přihlášení je povinné.'; end if;
  if v_nickname !~ '^[A-Za-z0-9_]{3,20}$' then raise exception 'Přezdívka musí mít 3–20 znaků.'; end if;

  update public.profiles
     set nickname = v_nickname,
         leaderboard_opt_in = coalesce(p_leaderboard_opt_in,false),
         leaderboard_consent_at = case
           when coalesce(p_leaderboard_opt_in,false) and not leaderboard_opt_in then now()
           else leaderboard_consent_at end,
         leaderboard_consent_withdrawn_at = case
           when coalesce(p_leaderboard_opt_in,false) then null
           when leaderboard_opt_in then now()
           else leaderboard_consent_withdrawn_at end,
         leaderboard_consent_version = case
           when coalesce(p_leaderboard_opt_in,false) then 'leaderboard-v1'
           else leaderboard_consent_version end,
         updated_at = now()
   where id = v_user_id
   returning * into v_profile;

  if not found then raise exception 'Profil nebyl nalezen.'; end if;
  return v_profile;
end;
$$;

create or replace function private.save_game_session(
  p_session_id uuid, p_level_id text, p_state jsonb
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_user_id uuid := auth.uid();
begin
  if v_user_id is null then raise exception 'Přihlášení je povinné.'; end if;
  if p_session_id is null or p_level_id is null or p_level_id not in ('forest-01','animals-01','plants-01','water-01','berries-01','birds-01','town-01','town-02','town-03','town-04','town-05','town-06','beyond-01','beyond-02','beyond-03','beyond-04','beyond-05','beyond-06','city-01','kitchen-01','sea-01','mountains-01','beyond-07','beyond-08','beyond-09','beyond-10','mountain-01','mountain-02','mountain-03','mountain-04','mountain-05','mountain-06','shore-01','shore-02','shore-03','shore-04','shore-05','shore-06','cave-01','cave-02','cave-03','cave-04','cave-05','cave-06','tech-01','tech-02','tech-03','tech-04','tech-05','tech-06','beyond-11','beyond-12') then
    raise exception 'Neplatná relace nebo neznámá úroveň.';
  end if;
  if p_state is null or jsonb_typeof(p_state) <> 'object'
     or octet_length(p_state::text) > 30000 then
    raise exception 'Neplatný nebo příliš velký stav hry.';
  end if;

  insert into public.game_sessions as existing_session(id,user_id,level_id,state,updated_at)
  values(p_session_id,v_user_id,p_level_id,p_state,now())
  on conflict (id) do update
     set state = excluded.state,
         level_id = excluded.level_id,
         updated_at = now()
   where existing_session.user_id = v_user_id;

  return true;
end;
$$;

create or replace function private.submit_level_result(
  p_level_id text, p_mistakes integer
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_stars integer;
begin
  if v_user_id is null then raise exception 'Přihlášení je povinné.'; end if;
  if p_level_id is null or p_level_id not in ('forest-01','animals-01','plants-01','water-01','berries-01','birds-01','town-01','town-02','town-03','town-04','town-05','town-06','beyond-01','beyond-02','beyond-03','beyond-04','beyond-05','beyond-06','city-01','kitchen-01','sea-01','mountains-01','beyond-07','beyond-08','beyond-09','beyond-10','mountain-01','mountain-02','mountain-03','mountain-04','mountain-05','mountain-06','shore-01','shore-02','shore-03','shore-04','shore-05','shore-06','cave-01','cave-02','cave-03','cave-04','cave-05','cave-06','tech-01','tech-02','tech-03','tech-04','tech-05','tech-06','beyond-11','beyond-12') or p_mistakes < 0 or p_mistakes > 999 then
    raise exception 'Neplatný výsledek.';
  end if;

  -- Client supplies mistakes; server derives stars. This is basic validation,
  -- not anti-cheat proof. Competitive hardening requires deterministic server puzzles.
  v_stars := case when p_mistakes <= 2 then 3 when p_mistakes <= 5 then 2 else 1 end;

  insert into public.level_results(user_id,level_id,stars,mistakes)
  values(v_user_id,p_level_id,v_stars,p_mistakes)
  on conflict (user_id,level_id) do update
    set stars = greatest(public.level_results.stars,excluded.stars),
        mistakes = case
          when excluded.stars > public.level_results.stars then excluded.mistakes
          when excluded.stars = public.level_results.stars then least(public.level_results.mistakes,excluded.mistakes)
          else public.level_results.mistakes end,
        completed_at = case
          when excluded.stars > public.level_results.stars
            or (excluded.stars = public.level_results.stars and excluded.mistakes < public.level_results.mistakes)
          then now() else public.level_results.completed_at end;
end;
$$;

create or replace function private.get_public_leaderboard()
returns table("position" bigint,nickname text,points bigint,levels_completed bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select
    row_number() over(order by sum(r.stars) desc,count(*) desc,min(r.completed_at)),
    p.nickname,
    sum(r.stars)::bigint,
    count(*)::bigint
  from public.profiles p
  join public.level_results r on r.user_id = p.id
  where p.leaderboard_opt_in = true
  group by p.id,p.nickname
  order by sum(r.stars) desc,count(*) desc,min(r.completed_at)
  limit 100;
$$;

create or replace function private.get_my_level_results()
returns table(level_id text,stars smallint,mistakes integer,completed_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $
  select r.level_id,r.stars,r.mistakes,r.completed_at
  from public.level_results r
  where r.user_id = auth.uid();
$;

-- Server-only recent-auth-session check used by the delete-account Edge Function.
-- The public wrapper is granted only to service_role; it is not an end-user RPC.
create or replace function private.is_auth_session_recent(
  p_user_id uuid,
  p_session_id uuid,
  p_max_age_seconds integer default 600
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $
  select exists (
    select 1
    from auth.sessions s
    where s.id = p_session_id
      and s.user_id = p_user_id
      and s.created_at >= now() - make_interval(secs => greatest(60, least(p_max_age_seconds, 1800)))
      and s.created_at <= now() + interval '1 minute'
      and (s.not_after is null or s.not_after > now())
  );
$;

create or replace function public.get_my_level_results()
returns table(level_id text,stars smallint,mistakes integer,completed_at timestamptz)
language sql
stable
security invoker
set search_path = ''
as $ select * from private.get_my_level_results(); $;

create or replace function public.is_auth_session_recent(
  p_user_id uuid,
  p_session_id uuid,
  p_max_age_seconds integer default 600
)
returns boolean
language sql
stable
security invoker
set search_path = ''
as $
  select private.is_auth_session_recent(p_user_id,p_session_id,p_max_age_seconds);
$;

revoke all on function private.is_auth_session_recent(uuid,uuid,integer) from public, anon, authenticated, service_role;
revoke all on function public.is_auth_session_recent(uuid,uuid,integer) from public, anon, authenticated, service_role;
grant usage on schema private to service_role;
grant execute on function private.is_auth_session_recent(uuid,uuid,integer) to service_role;
grant execute on function public.is_auth_session_recent(uuid,uuid,integer) to service_role;

-- Helper functions are intentionally kept in the non-exposed schema private.
-- SECURITY INVOKER wrappers below require USAGE on this schema and narrowly scoped
-- EXECUTE grants for their callers. Keep private OUT of Data API > Exposed schemas.
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to anon, authenticated, service_role;

revoke all on function private.register_profile(text,boolean,boolean) from public, anon, authenticated, service_role;
revoke all on function private.update_profile_settings(text,boolean) from public, anon, authenticated, service_role;
revoke all on function private.save_game_session(uuid,text,jsonb) from public, anon, authenticated, service_role;
revoke all on function private.submit_level_result(text,integer) from public, anon, authenticated, service_role;
revoke all on function private.get_public_leaderboard() from public, anon, authenticated, service_role;
revoke all on function private.get_my_level_results() from public, anon, authenticated, service_role;

grant execute on function private.register_profile(text,boolean,boolean) to authenticated;
grant execute on function private.update_profile_settings(text,boolean) to authenticated;
grant execute on function private.save_game_session(uuid,text,jsonb) to authenticated;
grant execute on function private.submit_level_result(text,integer) to authenticated;
-- The leaderboard helper returns only nicknames and scores from opted-in profiles.
grant execute on function private.get_public_leaderboard() to anon, authenticated;
grant execute on function private.get_my_level_results() to authenticated;

-- Public RPC wrappers are SECURITY INVOKER, have an empty search_path, and can
-- call only the narrowly granted helper functions in the non-exposed private schema.
create or replace function public.register_profile(
  p_nickname text, p_age_confirmed boolean, p_leaderboard_opt_in boolean default false
) returns public.profiles
language sql
security invoker
set search_path = ''
as $$ select private.register_profile(p_nickname,p_age_confirmed,p_leaderboard_opt_in); $$;

create or replace function public.update_profile_settings(
  p_nickname text, p_leaderboard_opt_in boolean
) returns public.profiles
language sql
security invoker
set search_path = ''
as $$ select private.update_profile_settings(p_nickname,p_leaderboard_opt_in); $$;

create or replace function public.save_game_session(
  p_session_id uuid, p_level_id text, p_state jsonb
) returns boolean
language sql
security invoker
set search_path = ''
as $$ select private.save_game_session(p_session_id,p_level_id,p_state); $$;

create or replace function public.submit_level_result(
  p_level_id text, p_mistakes integer
) returns void
language sql
security invoker
set search_path = ''
as $$ select private.submit_level_result(p_level_id,p_mistakes); $$;

create or replace function public.get_public_leaderboard()
returns table("position" bigint,nickname text,points bigint,levels_completed bigint)
language sql
stable
security invoker
set search_path = ''
as $$ select * from private.get_public_leaderboard(); $$;

revoke all on function public.register_profile(text,boolean,boolean) from public, anon, authenticated, service_role;
revoke all on function public.update_profile_settings(text,boolean) from public, anon, authenticated, service_role;
revoke all on function public.save_game_session(uuid,text,jsonb) from public, anon, authenticated, service_role;
revoke all on function public.submit_level_result(text,integer) from public, anon, authenticated, service_role;
revoke all on function public.get_public_leaderboard() from public, anon, authenticated, service_role;
revoke all on function public.get_my_level_results() from public, anon, authenticated, service_role;

grant execute on function public.register_profile(text,boolean,boolean) to authenticated;
grant execute on function public.update_profile_settings(text,boolean) to authenticated;
grant execute on function public.save_game_session(uuid,text,jsonb) to authenticated;
grant execute on function public.submit_level_result(text,integer) to authenticated;
grant execute on function public.get_public_leaderboard() to anon, authenticated;
grant execute on function public.get_my_level_results() to authenticated;
