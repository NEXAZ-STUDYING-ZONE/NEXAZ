create or replace function change_username(p_name text, p_handle text, p_email text, p_pass text)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  uid uuid := auth.uid();
  u auth.users%rowtype;
  nm text := btrim(coalesce(p_name, ''));
begin
  if uid is null then
    raise exception 'not_authenticated';
  end if;
  if char_length(nm) < 2 then
    raise exception 'bad_name';
  end if;
  select * into u from auth.users where id = uid;
  if coalesce(u.encrypted_password, '') <> '' then
    if coalesce(p_pass, '') = '' or u.encrypted_password <> crypt(p_pass, u.encrypted_password) then
      raise exception 'wrong_password';
    end if;
  end if;
  if exists (select 1 from profiles where handle = p_handle and id <> uid) then
    raise exception 'name_taken' using errcode = '23505';
  end if;
  if lower(coalesce(u.email, '')) like '%@nexus.app' then
    if exists (select 1 from auth.users where lower(email) = lower(p_email) and id <> uid) then
      raise exception 'name_taken' using errcode = '23505';
    end if;
    update auth.users
       set email = lower(p_email),
           raw_user_meta_data = jsonb_set(coalesce(raw_user_meta_data, '{}'::jsonb), '{display_name}', to_jsonb(nm)),
           updated_at = now()
     where id = uid;
    update auth.identities
       set identity_data = jsonb_set(coalesce(identity_data, '{}'::jsonb), '{email}', to_jsonb(lower(p_email))),
           updated_at = now()
     where user_id = uid and provider = 'email';
  else
    update auth.users
       set raw_user_meta_data = jsonb_set(coalesce(raw_user_meta_data, '{}'::jsonb), '{display_name}', to_jsonb(nm)),
           updated_at = now()
     where id = uid;
  end if;
  update profiles set name = nm, handle = p_handle where id = uid;
end
$$;

revoke all on function change_username(text, text, text, text) from public;
grant execute on function change_username(text, text, text, text) to authenticated;

notify pgrst, 'reload schema';
