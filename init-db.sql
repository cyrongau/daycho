-- INIT DATABASE SCRIPT
-- This script sets up the local database for Daycho App, emulating Supabase structure for PostgREST.

-- ==========================================
-- 0. EXTENSIONS & SCHEMAS
-- ==========================================
create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

create schema if not exists auth;
create schema if not exists public;

-- ==========================================
-- 1. AUTH EMULATION (Supabase-like)
-- ==========================================

-- Roles for PostgREST
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticator') then
    create role authenticator noinherit login password 'postgrespassword';
  end if;
  grant anon to authenticator;
end
$$;

create table if not exists auth.users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  encrypted_password text not null,
  created_at timestamp with time zone default now()
);

-- Mock auth.uid() function for RLS
create or replace function auth.uid() 
returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claims', true)::json->>'sub', '')::uuid;
$$;

-- Mock auth.role() function for RLS
create or replace function auth.role() 
returns text language sql stable as $$
  select nullif(current_setting('request.jwt.claims', true)::json->>'role', '');
$$;

-- Grant access to schemas
grant usage on schema public to anon;
grant usage on schema auth to anon;

-- ==========================================
-- 2. CORE TABLES (from master_migration.sql)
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
  created_at timestamp with time zone default now() not null,
  bio text,
  hourly_rate int,
  subjects text[],
  rating float default 5.0,
  dob date,
  performance_score int default 100
);

create table if not exists public.tasks (
  id uuid default uuid_generate_v4() primary key,
  assigned_to uuid references public.profiles(id) not null,
  title text not null,
  category text not null,
  status text default 'PENDING' check (status in ('PENDING', 'IN_PROGRESS', 'COMPLETED')),
  points int default 10,
  icon text,
  deadline timestamp with time zone,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.family_links (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.profiles(id) not null,
  child_id uuid references public.profiles(id) not null,
  created_at timestamp with time zone default now() not null,
  unique(parent_id, child_id)
);

-- Add rest of the tables here (truncated for brevity in init, but matching master_migration)
create table if not exists public.activity_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  event text not null,
  icon text,
  points int default 0,
  created_at timestamp with time zone default now() not null
);

-- (Adding other tables from master_migration.sql to complete the schema)
create table if not exists public.user_content (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  type text not null check (type in ('ART', 'STORY', 'JOURNAL')),
  title text,
  content text,
  media_url text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.friends (
  id uuid default uuid_generate_v4() primary key,
  requester_id uuid references public.profiles(id) not null,
  recipient_id uuid references public.profiles(id) not null,
  status text default 'PENDING' check (status in ('PENDING', 'ACCEPTED', 'BLOCKED')),
  created_at timestamp with time zone default now() not null,
  unique(requester_id, recipient_id)
);

-- ==========================================
-- 5. TRIGGERS (from 002_user_triggers.sql)
-- ==========================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  _role text;
  _name text;
begin
  -- Get metadata from the signup payload (emulating Supabase raw_user_meta_data)
  -- In a real setup, you might pass this via JWT claims or a separate table
  -- For now, we'll use defaults if missing
  _role := 'PARENT'; 
  _name := split_part(new.email, '@', 1);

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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.family_links enable row level security;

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

-- Grant permissions on tables to anon role for PostgREST
grant select, insert, update, delete on all tables in schema public to anon;
grant usage, select on all sequences in schema public to anon;

-- ==========================================
-- 4. JWT AUTH UTILS
-- ==========================================
-- This is a simple login function for local dev
create or replace function auth.sign_in(email text, password text) returns text as $$
declare
  _user_id uuid;
  _role text;
  _jwt_secret text := 'super-secret-jwt-token-with-at-least-32-characters-long';
begin
  select id from auth.users where users.email = sign_in.email and users.encrypted_password = crypt(sign_in.password, users.encrypted_password) into _user_id;
  
  if _user_id is null then
    raise exception 'invalid email or password';
  end if;

  select role from public.profiles where id = _user_id into _role;

  -- PostgREST expected JWT structure
  -- This is a placeholder, actual JWT sign needs pgjson or similar if done in SQL, 
  -- but for local dev we can just return the ID for now or use a tool to sign.
  return _user_id::text; 
end;
$$ language plpgsql security definer;
