-- 1. Language: Vocabulary Bank
create table public.vocabulary_bank (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  word text not null,
  definition text,
  example text,
  mastered boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Bible: Saved Verses
create table public.saved_verses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  reference text not null, -- e.g. "John 3:16"
  text text not null,
  note text, -- Optional user reflection
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table public.vocabulary_bank enable row level security;
alter table public.saved_verses enable row level security;

create policy "Users can view own vocab" on public.vocabulary_bank for select using (auth.uid() = user_id);
create policy "Users can insert own vocab" on public.vocabulary_bank for insert with check (auth.uid() = user_id);
create policy "Users can update own vocab" on public.vocabulary_bank for update using (auth.uid() = user_id);

create policy "Users can view own verses" on public.saved_verses for select using (auth.uid() = user_id);
create policy "Users can insert own verses" on public.saved_verses for insert with check (auth.uid() = user_id);
create policy "Users can delete own verses" on public.saved_verses for delete using (auth.uid() = user_id);
