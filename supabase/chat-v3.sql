alter table messages add column if not exists reply_to bigint references messages(id) on delete set null;
alter table profiles add column if not exists last_seen timestamptz;

create table if not exists reactions(
  message_id bigint not null references messages(id) on delete cascade,
  user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  emoji text not null check (char_length(emoji) between 1 and 16),
  created_at timestamptz not null default now(),
  primary key(message_id,user_id));
create index if not exists reactions_msg_idx on reactions(message_id);
alter table reactions enable row level security;

create or replace function msg_room(m bigint) returns uuid
  language sql security definer stable set search_path=public as
  $$ select room_id from messages where id=m $$;

drop policy if exists "reactions read" on reactions;
create policy "reactions read" on reactions for select to authenticated
  using (is_member(msg_room(message_id)));
revoke insert,update,delete on reactions from authenticated;
grant select on reactions to authenticated;

create or replace function react(p_id bigint,p_emoji text)
returns text language plpgsql security definer set search_path=public as $$
declare cur text;
begin
  if not is_member(msg_room(p_id)) then return null; end if;
  select emoji into cur from reactions where message_id=p_id and user_id=auth.uid();
  if coalesce(p_emoji,'')='' or cur=p_emoji then
    delete from reactions where message_id=p_id and user_id=auth.uid();
    return null;
  end if;
  insert into reactions(message_id,user_id,emoji) values(p_id,auth.uid(),left(p_emoji,16))
  on conflict(message_id,user_id) do update set emoji=excluded.emoji,created_at=now();
  return p_emoji;
end $$;

grant execute on function react to authenticated;

do $$ begin
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='reactions') then
    alter publication supabase_realtime add table reactions;
  end if;
end $$;

alter table receipts replica identity full;
