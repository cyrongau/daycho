-- MASTER MIGRATION SCRIPT
-- This script combines all schema definitions and policies idempotently.
-- Run this in the Supabase SQL Editor.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ==========================================
-- 1. PROFILES & CORE (from supabase_schema.sql)
-- ==========================================

create table if not exists public.profiles (
  id uuid references auth.users not null primary key,
  role text not null check (role in ('CHILD', 'PARENT', 'TUTOR', 'ADMIN')),
  name text not null,
  avatar text,
  tier text check (tier in ('TIER1', 'TIER2', 'TIER3')),
  stars int default 0,
  coins int default 0,
  streak int default 0,
  xp int default 0,
  pin text,
  skills jsonb default '{"math": 0, "language": 0, "art": 0, "bible": 0, "music": 0, "lifeSkills": 0}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Updates from live_tutor_schema.sql (adding columns if missing)
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists hourly_rate int;
alter table public.profiles add column if not exists subjects text[];
alter table public.profiles add column if not exists rating float default 5.0;
alter table public.profiles add column if not exists dob date;
alter table public.profiles add column if not exists performance_score int default 100;

create table if not exists public.tasks (
  id uuid default uuid_generate_v4() primary key,
  assigned_to uuid references public.profiles(id) not null,
  title text not null,
  category text not null,
  status text default 'PENDING' check (status in ('PENDING', 'IN_PROGRESS', 'COMPLETED')),
  points int default 10,
  icon text,
  deadline timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.family_links (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  child_id uuid references public.profiles(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(parent_id, child_id)
);

-- ==========================================
-- 2. ACTIVITY & CONTENT (from extended_schema.sql)
-- ==========================================

create table if not exists public.activity_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  event text not null,
  icon text,
  points int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.user_content (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  type text not null check (type in ('ART', 'STORY', 'JOURNAL')),
  title text,
  content text,
  media_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 3. SOCIAL (from social_schema.sql)
-- ==========================================

create table if not exists public.friends (
  id uuid default uuid_generate_v4() primary key,
  requester_id uuid references public.profiles(id) not null,
  recipient_id uuid references public.profiles(id) not null,
  status text default 'PENDING' check (status in ('PENDING', 'ACCEPTED', 'BLOCKED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(requester_id, recipient_id)
);

create table if not exists public.groups (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text check (type in ('MUSIC_BAND', 'BIBLE_STUDY', 'FRIEND_SQUAD')),
  created_by uuid references public.profiles(id) not null,
  icon text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.group_members (
  id uuid default uuid_generate_v4() primary key,
  group_id uuid references public.groups(id) not null,
  user_id uuid references public.profiles(id) not null,
  role text default 'MEMBER' check (role in ('LEADER', 'MEMBER')),
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(group_id, user_id)
);

create table if not exists public.bible_programs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  total_days int not null,
  difficulty text check (difficulty in ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.user_programs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  program_id uuid references public.bible_programs(id) not null,
  current_day int default 1,
  status text default 'IN_PROGRESS' check (status in ('IN_PROGRESS', 'COMPLETED')),
  last_activity timestamp with time zone,
  unique(user_id, program_id)
);

-- ==========================================
-- 4. SUBJECTS (from subject_schema.sql)
-- ==========================================

create table if not exists public.vocabulary_bank (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  word text not null,
  definition text,
  example text,
  mastered boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.saved_verses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  reference text not null,
  text text not null,
  note text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 5. LIVE TUTOR (from live_tutor_schema.sql)
-- ==========================================

create table if not exists public.lessons (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  student_id uuid references public.profiles(id) not null,
  subject text not null,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  status text default 'SCHEDULED' check (status in ('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED')),
  video_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  reviewer_id uuid references public.profiles(id) not null,
  rating int check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.monitoring_logs (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  lesson_id uuid references public.lessons(id) not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  left_at timestamp with time zone
);

-- ==========================================
-- 6. TALENT SHOWCASE (from talent_schema.sql)
-- ==========================================

create table if not exists public.competitions (
  id uuid default uuid_generate_v4() primary key,
  season text not null,
  category text not null,
  status text default 'OPEN' check (status in ('OPEN', 'AUDITION', 'VOTING', 'CLOSED')),
  start_date timestamp with time zone default timezone('utc'::text, now()) not null,
  end_date timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.registrations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  video_url text not null,
  category text not null, 
  status text default 'PENDING' check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.contestants (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  competition_id uuid references public.competitions(id) not null,
  round int default 1,
  score int default 0,
  video_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, competition_id, round)
);

create table if not exists public.votes (
  id uuid default uuid_generate_v4() primary key,
  voter_id uuid references public.profiles(id) not null,
  contestant_id uuid references public.contestants(id) not null,
  round int not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(voter_id, contestant_id, round)
);

-- ==========================================
-- 7. RLS HARDENING & SECURITY (from rls_hardening.sql)
-- ==========================================

-- Enable RLS on ALL tables
alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.family_links enable row level security;
alter table public.activity_logs enable row level security;
alter table public.user_content enable row level security;
alter table public.friends enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.bible_programs enable row level security;
alter table public.user_programs enable row level security;
alter table public.vocabulary_bank enable row level security;
alter table public.saved_verses enable row level security;
alter table public.lessons enable row level security;
alter table public.reviews enable row level security;
alter table public.monitoring_logs enable row level security;
alter table public.competitions enable row level security;
alter table public.registrations enable row level security;
alter table public.contestants enable row level security;
alter table public.votes enable row level security;

-- Methods
create or replace function public.is_parent_of(_child_id uuid)
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.family_links
    where parent_id = auth.uid() and child_id = _child_id
  );
$$;

create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'ADMIN'
  );
$$;

-- Protect Profile Stats Trigger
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

-- Policies
-- (We drop existing policies to ensure clean state and avoid duplicates)

-- Profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

drop policy if exists "Public read profiles" on public.profiles;
create policy "Public read profiles" on public.profiles for select using (true);

-- Tasks
drop policy if exists "Users can view assigned tasks" on public.tasks;
drop policy if exists "Users can update assigned tasks" on public.tasks;
drop policy if exists "Users and Parents can view tasks" on public.tasks;
create policy "Users and Parents can view tasks" on public.tasks for select using (auth.uid() = assigned_to or public.is_parent_of(assigned_to));

drop policy if exists "Parents can assign tasks" on public.tasks;
create policy "Parents can assign tasks" on public.tasks for insert with check (public.is_parent_of(assigned_to));

drop policy if exists "Assigned user can update status" on public.tasks;
create policy "Assigned user can update status" on public.tasks for update using (auth.uid() = assigned_to);

drop policy if exists "Parents can update tasks" on public.tasks;
create policy "Parents can update tasks" on public.tasks for update using (public.is_parent_of(assigned_to));

-- Activity Logs
drop policy if exists "Users can view own logs" on public.activity_logs;
drop policy if exists "Users can insert own logs" on public.activity_logs;
drop policy if exists "Users and Parents can view logs" on public.activity_logs;

create policy "Users and Parents can view logs" on public.activity_logs for select using (auth.uid() = user_id or public.is_parent_of(user_id));
create policy "Users can insert own logs" on public.activity_logs for insert with check (auth.uid() = user_id);

-- User Content
drop policy if exists "Users can view own content" on public.user_content;
create policy "Users can view own content" on public.user_content for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own content" on public.user_content;
create policy "Users can insert own content" on public.user_content for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update own content" on public.user_content;
create policy "Users can update own content" on public.user_content for update using (auth.uid() = user_id);

-- Family Links
drop policy if exists "View own family links" on public.family_links;
create policy "View own family links" on public.family_links for select using (auth.uid() = parent_id or auth.uid() = child_id);

-- Friends
drop policy if exists "Read friends" on public.friends;
create policy "Read friends" on public.friends for select using (auth.uid() = requester_id or auth.uid() = recipient_id);

drop policy if exists "Send friend request" on public.friends;
create policy "Send friend request" on public.friends for insert with check (auth.uid() = requester_id);

drop policy if exists "Update friend status" on public.friends;
create policy "Update friend status" on public.friends for update using (auth.uid() = recipient_id);

-- Groups & Members
drop policy if exists "Read groups" on public.groups;
create policy "Read groups" on public.groups for select using (true);

drop policy if exists "Authenticated users can create groups" on public.groups;
create policy "Authenticated users can create groups" on public.groups for insert with check (auth.uid() = created_by);

drop policy if exists "Authenticated users can join groups" on public.group_members;
create policy "Authenticated users can join groups" on public.group_members for insert with check (auth.uid() = user_id);

-- Bible Programs
drop policy if exists "Read programs" on public.bible_programs;
create policy "Read programs" on public.bible_programs for select using (true);

-- Subject: Vocabulary
drop policy if exists "Users can view own vocab" on public.vocabulary_bank;
create policy "Users can view own vocab" on public.vocabulary_bank for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own vocab" on public.vocabulary_bank;
create policy "Users can insert own vocab" on public.vocabulary_bank for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update own vocab" on public.vocabulary_bank;
create policy "Users can update own vocab" on public.vocabulary_bank for update using (auth.uid() = user_id);

-- Subject: Verses
drop policy if exists "Users can view own verses" on public.saved_verses;
create policy "Users can view own verses" on public.saved_verses for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own verses" on public.saved_verses;
create policy "Users can insert own verses" on public.saved_verses for insert with check (auth.uid() = user_id);

drop policy if exists "Users can delete own verses" on public.saved_verses;
create policy "Users can delete own verses" on public.saved_verses for delete using (auth.uid() = user_id);

-- Live Tutor
drop policy if exists "Public read lessons" on public.lessons;
create policy "Public read lessons" on public.lessons for select using (true);

drop policy if exists "Tutors update own lessons" on public.lessons;
create policy "Tutors update own lessons" on public.lessons for update using (auth.uid() = tutor_id);

drop policy if exists "Public read reviews" on public.reviews;
create policy "Public read reviews" on public.reviews for select using (true);

-- Talent Showcase
drop policy if exists "Read competitions" on public.competitions;
create policy "Read competitions" on public.competitions for select using (true);

drop policy if exists "Read registrations" on public.registrations;
create policy "Read registrations" on public.registrations for select using (true);

drop policy if exists "Read contestants" on public.contestants;
create policy "Read contestants" on public.contestants for select using (true);

drop policy if exists "Read votes" on public.votes;
create policy "Read votes" on public.votes for select using (true);

drop policy if exists "Insert registration" on public.registrations; -- Catch generic
drop policy if exists "User can register self" on public.registrations;
create policy "User can register self" on public.registrations for insert with check (auth.uid() = user_id);

drop policy if exists "Admins can update registration status" on public.registrations;
create policy "Admins can update registration status" on public.registrations for update using (public.is_admin());

drop policy if exists "Insert vote" on public.votes;
create policy "Insert vote" on public.votes for insert with check (auth.uid() = voter_id);
