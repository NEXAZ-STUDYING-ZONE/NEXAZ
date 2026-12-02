alter table members add column if not exists last_read_id bigint not null default 0;

update members m
   set last_read_id = coalesce((select max(id) from messages where room_id = m.room_id), 0)
 where last_read_id = 0;

create or replace function members_init_read() returns trigger
  language plpgsql as $$
begin
  new.last_read_id := coalesce((select max(id) from messages where room_id = new.room_id), 0);
  return new;
end $$;
drop trigger if exists members_init_read on members;
create trigger members_init_read before insert on members
  for each row execute function members_init_read();

alter table profiles add column if not exists hide_read boolean not null default false;
alter table profiles add column if not exists hide_online boolean not null default false;

create table if not exists receipts(
  message_id bigint not null references messages(id) on delete cascade,
  user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  delivered_at timestamptz not null default now(),
  read_at timestamptz,
  primary key(message_id,user_id));
create index if not exists receipts_user_idx on receipts(user_id);
alter table receipts enable row level security;
alter table receipts replica identity full;

create or replace function msg_sender(m bigint) returns uuid
  language sql security definer stable set search_path=public as
  $$ select sender from messages where id=m $$;

drop policy if exists "receipts read" on receipts;
create policy "receipts read" on receipts for select to authenticated
  using (user_id=auth.uid() or msg_sender(message_id)=auth.uid());
revoke insert,update,delete on receipts from authenticated;
grant select on receipts to authenticated;

create or replace function mark_delivered(p_room uuid default null)
returns void language plpgsql security definer set search_path=public as $$
begin
  insert into receipts(message_id,user_id)
  select m.id,auth.uid() from messages m
  where m.sender<>auth.uid()
    and (p_room is null or m.room_id=p_room)
    and m.room_id in (select room_id from members where user_id=auth.uid())
    and m.created_at>now()-interval '30 days'
  on conflict do nothing;
end $$;

drop function if exists mark_read(uuid);
create or replace function mark_read(p_room uuid, p_receipt boolean default true)
returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_member(p_room) then return; end if;
  update members
     set last_read_id = greatest(last_read_id, coalesce((select max(id) from messages where room_id=p_room),0))
   where room_id=p_room and user_id=auth.uid();
  insert into receipts(message_id,user_id)
  select m.id,auth.uid() from messages m
  where m.room_id=p_room and m.sender<>auth.uid()
  on conflict do nothing;
  if coalesce(p_receipt,true) then
    update receipts r set read_at=now()
      from messages m
     where m.id=r.message_id and m.room_id=p_room
       and r.user_id=auth.uid() and r.read_at is null;
  end if;
end $$;

create or replace function unread_counts()
returns table(room_id uuid, n bigint)
language sql security definer stable set search_path=public as $$
  select m.room_id, count(*)::bigint
    from members mem
    join messages m on m.room_id=mem.room_id and m.id>mem.last_read_id
                   and m.sender<>auth.uid() and m.deleted_at is null
   where mem.user_id=auth.uid()
   group by m.room_id
$$;

grant execute on function msg_sender(bigint), msg_room(bigint) to authenticated;
grant execute on function mark_delivered(uuid) to authenticated;
grant execute on function mark_read(uuid, boolean) to authenticated;
grant execute on function unread_counts() to authenticated;

do $$ begin
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='receipts') then
    alter publication supabase_realtime add table receipts;
  end if;
end $$;

notify pgrst, 'reload schema';
