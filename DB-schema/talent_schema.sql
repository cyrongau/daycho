-- 1. Competitions Table
create table public.competitions (
  id uuid default uuid_generate_v4() primary key,
  season text not null, -- e.g. "Season 1"
  category text not null, -- e.g. "Gospel Singing", "Instrumental"
  status text default 'OPEN' check (status in ('OPEN', 'AUDITION', 'VOTING', 'CLOSED')),
  start_date timestamp with time zone default timezone('utc'::text, now()) not null,
  end_date timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Registrations (Auditions Pool)
create table public.registrations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  video_url text not null,
  category text not null, 
  status text default 'PENDING' check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Contestants (Selected Participants)
create table public.contestants (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  competition_id uuid references public.competitions(id) not null,
  round int default 1, -- 1=Auditions, 2=Top10, 3=Finals
  score int default 0, -- Judge/Task Score
  video_url text not null, -- Can be same as registration or new for next round
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, competition_id, round)
);

-- 4. Votes
create table public.votes (
  id uuid default uuid_generate_v4() primary key,
  voter_id uuid references public.profiles(id) not null,
  contestant_id uuid references public.contestants(id) not null,
  round int not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(voter_id, contestant_id, round) -- One vote per contestant per round? Or one vote total per round? User said "participate to vote for their favourite performers", implying multiple votes allowed or one per contestant. Let's restrict to one vote per contestant per user per round to prevent spam.
);

-- 5. Enable RLS
alter table public.competitions enable row level security;
alter table public.registrations enable row level security;
alter table public.contestants enable row level security;
alter table public.votes enable row level security;

-- 6. Policies (Simplified for Dev)
create policy "Read competitions" on public.competitions for select using (true);
create policy "Read registrations" on public.registrations for select using (true); 
create policy "Read contestants" on public.contestants for select using (true);
create policy "Read votes" on public.votes for select using (true);

create policy "Insert registration" on public.registrations for insert with check (auth.uid() = user_id);
create policy "Insert vote" on public.votes for insert with check (auth.uid() = voter_id);
