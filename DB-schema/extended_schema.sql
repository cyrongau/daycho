-- 1. Activity Logs (History Timeline)
create table public.activity_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  event text not null, -- e.g. "Read 'David and Goliath'"
  icon text, -- e.g. "church", "palette"
  points int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. User Content (Art, Stories)
create table public.user_content (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  type text not null check (type in ('ART', 'STORY', 'JOURNAL')),
  title text,
  content text, -- Store text for stories
  media_url text, -- Store image URL for art
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table public.activity_logs enable row level security;
alter table public.user_content enable row level security;

create policy "Users can view own logs" on public.activity_logs for select using (auth.uid() = user_id);
create policy "Users can insert own logs" on public.activity_logs for insert with check (auth.uid() = user_id);

create policy "Users can view own content" on public.user_content for select using (auth.uid() = user_id);
create policy "Users can insert own content" on public.user_content for insert with check (auth.uid() = user_id);
create policy "Users can update own content" on public.user_content for update using (auth.uid() = user_id);
