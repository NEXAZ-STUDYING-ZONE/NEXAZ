create table if not exists public.nexus_login_attempts (
  attempt_key text primary key,
  window_started_at timestamptz not null,
  attempts integer not null
);

revoke all on table public.nexus_login_attempts from public, anon, authenticated;

create or replace function public.nexus_login_email(p_handle text, p_password text)
returns text
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_email text;
  v_headers jsonb;
  v_ip text;
  v_key text;
  v_attempts integer;
begin
  if coalesce(trim(p_handle), '') = '' or coalesce(p_password, '') = '' then
    return null;
  end if;

  begin
    v_headers := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  exception when others then
    v_headers := '{}'::jsonb;
  end;

  v_ip := split_part(coalesce(
    v_headers->>'cf-connecting-ip',
    v_headers->>'x-real-ip',
    v_headers->>'x-forwarded-for',
    ''
  ), ',', 1);

  if coalesce(trim(v_ip), '') = '' then
    return null;
  end if;

  v_key := encode(digest(lower(trim(p_handle)) || ':' || trim(v_ip), 'sha256'), 'hex');

  perform pg_advisory_xact_lock(hashtext(v_key));

  insert into public.nexus_login_attempts(attempt_key, window_started_at, attempts)
  values(v_key, now(), 1)
  on conflict (attempt_key) do update
    set attempts = case
          when public.nexus_login_attempts.window_started_at <= now() - interval '15 minutes' then 1
          else public.nexus_login_attempts.attempts + 1
        end,
        window_started_at = case
          when public.nexus_login_attempts.window_started_at <= now() - interval '15 minutes' then now()
          else public.nexus_login_attempts.window_started_at
        end
  returning attempts into v_attempts;

  if v_attempts > 5 then
    return null;
  end if;

  select u.email
    into v_email
    from auth.users u
    join public.profiles p on p.id = u.id
   where lower(p.handle) = lower(trim(p_handle))
     and coalesce(u.encrypted_password, '') <> ''
     and u.encrypted_password = crypt(p_password, u.encrypted_password)
   limit 1;

  if v_email is not null then
    delete from public.nexus_login_attempts where attempt_key = v_key;
  end if;

  return v_email;
end
$$;

revoke all on function public.nexus_login_email(text, text) from public;
grant execute on function public.nexus_login_email(text, text) to anon, authenticated;

create or replace function public.nexus_create_email_profile()
returns trigger
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_name text;
  v_handle text;
begin
  if coalesce(new.raw_app_meta_data->>'provider', '') <> 'email' then
    return new;
  end if;

  v_name := left(regexp_replace(trim(coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))), '[[:space:]]+', ' ', 'g'), 30);
  if char_length(v_name) < 2 then
    v_name := 'User';
  end if;

  v_handle := lower(coalesce(new.raw_user_meta_data->>'handle', ''));
  if v_handle !~ '^[a-z0-9_]{3,20}$' then
    v_handle := 'u' || substr(replace(new.id::text, '-', ''), 1, 19);
  end if;

  if exists (select 1 from public.profiles where handle = v_handle) then
    raise exception 'username_taken' using errcode = '23505';
  end if;

  insert into public.profiles(id, name, handle)
  values(new.id, v_name, v_handle)
  on conflict (id) do nothing;

  return new;
end
$$;

revoke all on function public.nexus_create_email_profile() from public, anon, authenticated;

drop trigger if exists nexus_auth_user_profile on auth.users;
create trigger nexus_auth_user_profile
after insert on auth.users
for each row execute function public.nexus_create_email_profile();

notify pgrst, 'reload schema';