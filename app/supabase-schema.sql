-- ============================================================
-- Anonymous Confession Platform Schema for Supabase
-- Members are read-only (managed in seed data)
-- Visitors remain fully anonymous at all times
-- ============================================================

-- Members table
create table if not exists members (
  id text primary key,
  username text unique not null,
  display_name text not null,
  role text not null default 'user',
  created_at timestamptz default now()
);

-- Confessions table
create table if not exists confessions (
  id uuid primary key default gen_random_uuid(),
  author_key text not null,
  target_member_id text not null,
  confession_text text not null,
  created_at timestamptz default now(),
  constraint confessions_unique_pair unique(author_key, target_member_id)
);

-- ============================================================
-- Row Level Security (RLS) Policies
-- ============================================================

alter table members enable row level security;
alter table confessions enable row level security;

-- Public read access for members
create policy "members_public_read" on members
  for select using (true);

-- Block client writes to members table
create policy "members_no_client_write" on members
  for all using (false);

-- Anonymous visitors can insert confessions
create policy "confessions_anon_insert" on confessions
  for insert with check (true);

-- Confessions are readable post-reveal
create policy "confessions_public_read" on confessions
  for select using (true);

-- Disable updates/deletes from client
create policy "confessions_no_update" on confessions
  for update using (false);

create policy "confessions_no_delete" on confessions
  for delete using (false);
