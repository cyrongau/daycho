-- Add remaining tables to complete the schema
create table if not exists public.groups (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text check (type in ('MUSIC_BAND', 'BIBLE_STUDY', 'FRIEND_SQUAD')),
  created_by uuid references public.profiles(id) not null,
  icon text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.group_members (
  id uuid default uuid_generate_v4() primary key,
  group_id uuid references public.groups(id) not null,
  user_id uuid references public.profiles(id) not null,
  role text default 'MEMBER' check (role in ('LEADER', 'MEMBER')),
  joined_at timestamp with time zone default now() not null,
  unique(group_id, user_id)
);

create table if not exists public.bible_programs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  total_days int not null,
  difficulty text check (difficulty in ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
  created_at timestamp with time zone default now() not null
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

create table if not exists public.vocabulary_bank (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  word text not null,
  definition text,
  example text,
  mastered boolean default false,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.saved_verses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  reference text not null,
  text text not null,
  note text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.lessons (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  student_id uuid references public.profiles(id) not null,
  subject text not null,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  status text default 'SCHEDULED' check (status in ('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED')),
  video_url text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  reviewer_id uuid references public.profiles(id) not null,
  rating int check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.monitoring_logs (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  lesson_id uuid references public.lessons(id) not null,
  joined_at timestamp with time zone default now() not null,
  left_at timestamp with time zone
);

create table if not exists public.competitions (
  id uuid default uuid_generate_v4() primary key,
  season text not null,
  category text not null,
  status text default 'OPEN' check (status in ('OPEN', 'AUDITION', 'VOTING', 'CLOSED')),
  start_date timestamp with time zone default now() not null,
  end_date timestamp with time zone,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.registrations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  video_url text not null,
  category text not null, 
  status text default 'PENDING' check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamp with time zone default now() not null
);

create table if not exists public.contestants (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  competition_id uuid references public.competitions(id) not null,
  round int default 1,
  score int default 0,
  video_url text not null,
  created_at timestamp with time zone default now() not null,
  unique(user_id, competition_id, round)
);

create table if not exists public.votes (
  id uuid default uuid_generate_v4() primary key,
  voter_id uuid references public.profiles(id) not null,
  contestant_id uuid references public.contestants(id) not null,
  round int not null,
  created_at timestamp with time zone default now() not null,
  unique(voter_id, contestant_id, round)
);

-- Re-grant everything to anon
grant select, insert, update, delete on all tables in schema public to anon;
grant usage, select on all sequences in schema public to anon;
