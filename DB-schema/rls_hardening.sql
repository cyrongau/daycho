-- RLS Hardening Script for DayCho Ecosystem
-- Run this in your Supabase SQL Editor to secure your database.

-- 0. Helper Functions
-- Check if the current user is a parent of the target child
create or replace function public.is_parent_of(_child_id uuid)
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.family_links
    where parent_id = auth.uid() and child_id = _child_id
  );
$$;

-- Check if current user is an Admin
create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'ADMIN'
  );
$$;

-- 1. Profiles Hardening
-- Prevent users from updating their own 'points', 'stars', 'tier' directly
create or replace function public.protect_profile_stats()
returns trigger language plpgsql as $$
begin
  if (new.stars is distinct from old.stars) or
     (new.coins is distinct from old.coins) or
     (new.tier is distinct from old.tier) or
     (new.xp is distinct from old.xp) then
     if not public.is_admin() then
        raise exception 'You cannot update your own stats directly. Must be done via system functions.';
     end if;
  end if;
  return new;
end;
$$;

drop trigger if exists on_profile_update on public.profiles;
create trigger on_profile_update
  before update on public.profiles
  for each row execute function public.protect_profile_stats();

-- 2. Tasks Policies (Update)
drop policy if exists "Users can view assigned tasks" on public.tasks;
drop policy if exists "Users can update assigned tasks" on public.tasks;

create policy "Users and Parents can view tasks"
  on public.tasks for select
  using (auth.uid() = assigned_to or public.is_parent_of(assigned_to));

create policy "Parents can assign tasks"
  on public.tasks for insert
  with check (public.is_parent_of(assigned_to));

create policy "Assigned user can update status"
  on public.tasks for update
  using (auth.uid() = assigned_to); -- Child marks as Done

create policy "Parents can update tasks"
  on public.tasks for update
  using (public.is_parent_of(assigned_to)); -- Parent reviews/edits

-- 3. Activity Logs (Update)
drop policy if exists "Users can view own logs" on public.activity_logs;
create policy "Users and Parents can view logs"
  on public.activity_logs for select
  using (auth.uid() = user_id or public.is_parent_of(user_id));

-- 4. Social Gap Fill (Friends & Groups)
-- Friends
drop policy if exists "Read friends" on public.friends;
create policy "Read friends" on public.friends for select
  using (auth.uid() = requester_id or auth.uid() = recipient_id);

create policy "Send friend request" on public.friends for insert
  with check (auth.uid() = requester_id);

create policy "Update friend status" on public.friends for update
  using (auth.uid() = recipient_id); -- Only recipient can Accept/Block (simplified)

-- Groups
create policy "Authenticated users can create groups"
  on public.groups for insert
  with check (auth.uid() = created_by);

create policy "Authenticated users can join groups"
  on public.group_members for insert
  with check (auth.uid() = user_id); -- User adds themselves

-- 5. Talent Registration Security
drop policy if exists "Insert registration" on public.registrations;
create policy "User can register self"
  on public.registrations for insert
  with check (auth.uid() = user_id);

create policy "Admins can update registration status"
  on public.registrations for update
  using (public.is_admin());

-- 6. Family Links Security
-- Only allow parents (or admins) to create links? For now, open for invitation flow, but restricted read.
drop policy if exists "Public read family_links" on public.family_links; -- If exists
create policy "View own family links"
  on public.family_links for select
  using (auth.uid() = parent_id or auth.uid() = child_id);
