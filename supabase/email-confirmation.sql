create or replace function public.nexus_login_email(p_handle text, p_password text)
returns text
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_email text;
begin
  if coalesce(trim(p_handle), '') = '' or coalesce(p_password, '') = '' then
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
