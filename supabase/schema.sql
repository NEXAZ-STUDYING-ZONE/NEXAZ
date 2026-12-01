-- NEXUS chat schema. Run once in Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists profiles(
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 2 and 30),
  handle text unique not null check (handle ~ '^[a-z0-9_]{3,20}$'),
  created_at timestamptz default now());

create table if not exists rooms(
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'room' check (kind in ('room','dm')),
  name text, description text,
  has_password boolean not null default false,
  pass_hash text,
  owner uuid references profiles(id) on delete set null,
  dm_key text unique,
  created_at timestamptz default now());

create table if not exists members(
  room_id uuid references rooms on delete cascade,
  user_id uuid references profiles on delete cascade,
  joined_at timestamptz default now(),
  primary key(room_id,user_id));

create table if not exists messages(
  id bigint generated always as identity primary key,
  room_id uuid not null references rooms on delete cascade,
  sender uuid not null references profiles on delete cascade default auth.uid(),
  kind text not null default 'text' check (kind in ('text','gif')),
  body text check (char_length(body) <= 2000),
  gif_url text,
  created_at timestamptz default now());
create index if not exists messages_room_idx on messages(room_id,id desc);

alter table profiles enable row level security;
alter table rooms enable row level security;
alter table members enable row level security;
alter table messages enable row level security;

create or replace function is_member(r uuid) returns boolean
  language sql security definer stable set search_path=public as
  $$ select exists(select 1 from members where room_id=r and user_id=auth.uid()) $$;

create policy "profiles read" on profiles for select to authenticated using (true);
create policy "profiles insert own" on profiles for insert to authenticated with check (id=auth.uid());
create policy "profiles update own" on profiles for update to authenticated using (id=auth.uid());
-- rooms are listed for discovery, but the password hash is never exposed (column grants below)
create policy "rooms read" on rooms for select to authenticated using (kind='room' or is_member(id));
create policy "members read" on members for select to authenticated using (is_member(room_id));
create policy "messages read" on messages for select to authenticated using (is_member(room_id));
create policy "messages insert" on messages for insert to authenticated
  with check (sender=auth.uid() and is_member(room_id));

revoke all on rooms from authenticated;
grant select(id,kind,name,description,has_password,owner,dm_key,created_at) on rooms to authenticated;

create or replace function create_room(p_name text,p_desc text,p_pass text)
returns uuid language plpgsql security definer set search_path=public as $$
declare rid uuid; begin
  if char_length(trim(p_name)) < 2 then raise exception 'name too short'; end if;
  insert into rooms(name,description,has_password,pass_hash,owner)
   values(trim(p_name),p_desc,coalesce(p_pass,'')<>'',
          case when coalesce(p_pass,'')<>'' then crypt(p_pass,gen_salt('bf')) end, auth.uid())
   returning id into rid;
  insert into members values(rid,auth.uid());
  return rid; end $$;

create or replace function join_room(p_room uuid,p_pass text)
returns boolean language plpgsql security definer set search_path=public as $$
declare r rooms; begin
  select * into r from rooms where id=p_room and kind='room';
  if not found then return false; end if;
  if r.has_password and crypt(coalesce(p_pass,''),r.pass_hash)<>r.pass_hash then return false; end if;
  insert into members values(p_room,auth.uid()) on conflict do nothing;
  return true; end $$;

create or replace function open_dm(p_other uuid)
returns uuid language plpgsql security definer set search_path=public as $$
declare k text; rid uuid; begin
  if p_other=auth.uid() then raise exception 'self'; end if;
  k:=least(auth.uid()::text,p_other::text)||':'||greatest(auth.uid()::text,p_other::text);
  select id into rid from rooms where dm_key=k;
  if rid is null then
    insert into rooms(kind,dm_key) values('dm',k) returning id into rid;
    insert into members values(rid,auth.uid()),(rid,p_other);
  end if; return rid; end $$;

grant execute on function create_room,join_room,open_dm to authenticated;
alter publication supabase_realtime add table messages;

alter table profiles add column if not exists avatar text check (avatar is null or char_length(avatar) <= 200000);
