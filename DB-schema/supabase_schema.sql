-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (Extends Auth)
create table public.profiles (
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

-- 2. Tasks Table (Quests)
create table public.tasks (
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

-- 3. Family Links (Parent-Child relationships)
create table public.family_links (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  child_id uuid references public.profiles(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(parent_id, child_id)
);

-- 4. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.family_links enable row level security;

-- 5. RLS Policies (Simplified for Dev)
-- Allow users to read/update their own profile
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Allow parents to view their children's profiles (via family_links) - Advanced logic omitted for simplicity, allowing public read for demo if needed, or:
create policy "Public read profiles" on public.profiles for select using (true);

-- Tasks policies
create policy "Users can view assigned tasks" on public.tasks for select using (auth.uid() = assigned_to);
create policy "Users can update assigned tasks" on public.tasks for update using (auth.uid() = assigned_to);
