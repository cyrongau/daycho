-- 1. Extend Profiles for Tutors and Child Logic
-- Add fields to existing profiles table
alter table public.profiles 
add column if not exists bio text,
add column if not exists hourly_rate int,
add column if not exists subjects text[], -- Array of subjects e.g. ['Math', 'Science']
add column if not exists rating float default 5.0,
add column if not exists dob date, -- For auto-tier promotion
add column if not exists performance_score int default 100; -- For task completion tracking

-- 2. Lessons Table (Booking System)
create table public.lessons (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  student_id uuid references public.profiles(id) not null,
  subject text not null,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  status text default 'SCHEDULED' check (status in ('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED')),
  video_url text, -- Link to meeting room
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Reviews Table
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  tutor_id uuid references public.profiles(id) not null,
  reviewer_id uuid references public.profiles(id) not null, -- Parent
  rating int check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Monitoring Logs (Parent Drop-ins)
create table public.monitoring_logs (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  lesson_id uuid references public.lessons(id) not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  left_at timestamp with time zone
);

-- 5. Enable RLS
alter table public.lessons enable row level security;
alter table public.reviews enable row level security;
alter table public.monitoring_logs enable row level security;

-- 6. Policies (Simplified)
create policy "Public read lessons" on public.lessons for select using (true);
create policy "Tutors update own lessons" on public.lessons for update using (auth.uid() = tutor_id);
create policy "Public read reviews" on public.reviews for select using (true);
