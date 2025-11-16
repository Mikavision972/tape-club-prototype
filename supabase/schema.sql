-- Supabase schema for Tape Club prototype
-- Run this in the Supabase SQL editor or via migration tooling

create extension if not exists "uuid-ossp";

-- PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  email text unique,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_email on public.profiles(email);

-- MEMBERSHIPS
create type public.membership_tier as enum ('standard', 'vip');
create type public.membership_status as enum ('active', 'pending', 'cancelled');

create table if not exists public.memberships (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tier public.membership_tier not null default 'standard',
  status public.membership_status not null default 'pending',
  started_at timestamptz not null default now(),
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_memberships_user_id on public.memberships(user_id);
create index if not exists idx_memberships_status on public.memberships(status);

-- EVENTS
create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  location text,
  start_at timestamptz not null,
  end_at timestamptz,
  capacity integer,
  created_at timestamptz not null default now()
);

create index if not exists idx_events_start_at on public.events(start_at);

-- GUESTLIST REQUESTS
create type public.guestlist_status as enum ('pending', 'approved', 'rejected');

create table if not exists public.guestlist_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  status public.guestlist_status not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists idx_guestlist_requests_user_id on public.guestlist_requests(user_id);
create index if not exists idx_guestlist_requests_event_id on public.guestlist_requests(event_id);

-- CHECKINS
create table if not exists public.checkins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  checked_in_at timestamptz not null default now()
);

alter table public.checkins
  add constraint checkins_user_event_unique unique (user_id, event_id);

create index if not exists idx_checkins_event_id on public.checkins(event_id);
create index if not exists idx_checkins_user_id on public.checkins(user_id);
create index if not exists idx_checkins_checked_in_at on public.checkins(checked_in_at desc);

-- PARTNERS
create table if not exists public.partners (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  address text,
  website text,
  created_at timestamptz not null default now()
);

-- PERKS
create table if not exists public.perks (
  id uuid primary key default uuid_generate_v4(),
  partner_id uuid not null references public.partners(id) on delete cascade,
  title text not null,
  description text,
  tier_required public.membership_tier not null default 'standard',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_perks_partner_id on public.perks(partner_id);
create index if not exists idx_perks_is_active on public.perks(is_active);

-- BASIC RLS ENABLEMENT
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.events enable row level security;
alter table public.guestlist_requests enable row level security;
alter table public.checkins enable row level security;
alter table public.partners enable row level security;
alter table public.perks enable row level security;

-- RLS POLICIES

-- Profiles: users can view and update their own profile
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Admin access example via custom claim 'role' = 'admin'
create policy "Admins can manage all profiles"
  on public.profiles
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

-- Memberships: user sees own memberships
create policy "Users can view own memberships"
  on public.memberships
  for select
  using (auth.uid() = user_id);

create policy "Admins can manage memberships"
  on public.memberships
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

-- Events: everyone authenticated can see events, admins manage
create policy "Authenticated users can view events"
  on public.events
  for select
  using (auth.role() = 'authenticated');

create policy "Admins can manage events"
  on public.events
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

-- Guestlist requests: users can see and create their own requests
create policy "Users can view own guestlist requests"
  on public.guestlist_requests
  for select
  using (auth.uid() = user_id);

create policy "Users can create guestlist requests for themselves"
  on public.guestlist_requests
  for insert
  with check (auth.uid() = user_id);

create policy "Admins can manage all guestlist requests"
  on public.guestlist_requests
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

-- Checkins: users can see their own checkins; admins manage
create policy "Users can view own checkins"
  on public.checkins
  for select
  using (auth.uid() = user_id);

create policy "Admins can manage checkins"
  on public.checkins
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

-- Partners and perks: readable by all authenticated, manageable by admins
create policy "Authenticated users can view partners"
  on public.partners
  for select
  using (auth.role() = 'authenticated');

create policy "Admins can manage partners"
  on public.partners
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

create policy "Authenticated users can view perks"
  on public.perks
  for select
  using (auth.role() = 'authenticated');

create policy "Admins can manage perks"
  on public.perks
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');


