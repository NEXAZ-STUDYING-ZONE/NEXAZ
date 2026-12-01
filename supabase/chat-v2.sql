alter table messages add column if not exists edited_at timestamptz;
alter table messages add column if not exists deleted_at timestamptz;

create table if not exists receipts(
  message_id bigint not null references messages(id) on delete cascade,
  user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  delivered_at timestamptz not null default now(),
  read_at timestamptz,
  primary key(message_id,user_id));
create index if not exists receipts_user_idx on receipts(user_id);
alter table receipts enable row level security;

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
    and not exists(select 1 from receipts r where r.message_id=m.id and r.user_id=auth.uid())
  on conflict do nothing;
end $$;

create or replace function mark_read(p_room uuid)
returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_member(p_room) then return; end if;
  insert into receipts(message_id,user_id,read_at)
  select m.id,auth.uid(),now() from messages m
  where m.room_id=p_room and m.sender<>auth.uid()
    and not exists(select 1 from receipts r where r.message_id=m.id and r.user_id=auth.uid() and r.read_at is not null)
  on conflict(message_id,user_id) do update set read_at=coalesce(receipts.read_at,excluded.read_at);
end $$;

create or replace function edit_message(p_id bigint,p_body text)
returns boolean language plpgsql security definer set search_path=public as $$
begin
  if char_length(trim(coalesce(p_body,'')))=0 then return false; end if;
  update messages set body=left(trim(p_body),2000),edited_at=now()
  where id=p_id and sender=auth.uid() and kind='text' and deleted_at is null
    and created_at>now()-interval '15 minutes';
  return found;
end $$;

create or replace function delete_message(p_id bigint)
returns boolean language plpgsql security definer set search_path=public as $$
begin
  update messages set deleted_at=now(),body=null,gif_url=null
  where id=p_id and sender=auth.uid() and deleted_at is null;
  return found;
end $$;

grant execute on function mark_delivered,mark_read,edit_message,delete_message to authenticated;

do $$ begin
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='receipts') then
    alter publication supabase_realtime add table receipts;
  end if;
end $$;
