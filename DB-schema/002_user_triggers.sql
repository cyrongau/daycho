-- Trigger to automatically create a Profile entry when a new User signs up via Supabase Auth

-- Function to handle new user insertion
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  _role text;
  _name text;
begin
  -- Get metadata from the signup payload (optional)
  _role := new.raw_user_meta_data->>'role';
  _name := new.raw_user_meta_data->>'name';

  -- Default fallback values if missing
  if _role is null then
    _role := 'PARENT'; -- Default to Parent if unspecified (safest)
  end if;

  if _name is null then
     _name := split_part(new.email, '@', 1); -- Default name from email
  end if;

  -- NOTE: We do not insert 'email' as it is not in the profiles table definition
  insert into public.profiles (id, name, role, tier, avatar)
  values (
    new.id,
    _name,
    _role,
    'TIER1',
    'https://ui-avatars.com/api/?name=' || _name
  );

  return new;
end;
$$;

-- Trigger definition
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
