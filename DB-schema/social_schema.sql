-- 1. Friends Table
create table public.friends (
  id uuid default uuid_generate_v4() primary key,
  requester_id uuid references public.profiles(id) not null,
  recipient_id uuid references public.profiles(id) not null,
  status text default 'PENDING' check (status in ('PENDING', 'ACCEPTED', 'BLOCKED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(requester_id, recipient_id)
);

-- 2. Groups Table
create table public.groups (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text check (type in ('MUSIC_BAND', 'BIBLE_STUDY', 'FRIEND_SQUAD')),
  created_by uuid references public.profiles(id) not null,
  icon text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Group Members
create table public.group_members (
  id uuid default uuid_generate_v4() primary key,
  group_id uuid references public.groups(id) not null,
  user_id uuid references public.profiles(id) not null,
  role text default 'MEMBER' check (role in ('LEADER', 'MEMBER')),
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(group_id, user_id)
);

-- 4. Bible Programs (Curriculum)
create table public.bible_programs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  total_days int not null,
  difficulty text check (difficulty in ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. User Programs (Progress Tracking)
create table public.user_programs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  program_id uuid references public.bible_programs(id) not null,
  current_day int default 1,
  status text default 'IN_PROGRESS' check (status in ('IN_PROGRESS', 'COMPLETED')),
  last_activity timestamp with time zone,
  unique(user_id, program_id)
);

-- 6. Enable RLS
alter table public.friends enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.bible_programs enable row level security;
alter table public.user_programs enable row level security;

-- 7. Policies (Simplified for Dev)
create policy "Read friends" on public.friends for select using (auth.uid() = requester_id or auth.uid() = recipient_id);
create policy "Read groups" on public.groups for select using (true);
create policy "Read programs" on public.bible_programs for select using (true);
