-- ============================================================
-- Anonymous Confession Platform Schema
-- Members are read-only (managed in app seed data)
-- Visitors remain fully anonymous at all times
-- ============================================================

-- Members table (read-only for public; no auth columns)
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  display_name text not null,
  role text not null default 'user',
  created_at timestamptz default now()
);

-- Confessions table (anonymous inserts only)
-- author_key: a hashed/opaque server-side key (IP+device combo, never stored client-side)
-- No user_id, no email, no cookies identifying the sender
create table if not exists confessions (
  id uuid primary key default gen_random_uuid(),
  author_key text not null,
  target_member_id uuid not null references members(id) on delete cascade,
  confession_text text not null,
  created_at timestamptz default now(),
  constraint confessions_unique_pair unique(author_key, target_member_id)
);

-- ============================================================
-- RLS Policies
-- ============================================================

alter table members enable row level security;
alter table confessions enable row level security;

-- Anyone can read members (public)
create policy "members_public_read" on members
  for select using (true);

-- No one can insert/update/delete members via client (managed in code)
create policy "members_no_client_write" on members
  for all using (false);

-- Anyone (anon) can insert a confession
create policy "confessions_anon_insert" on confessions
  for insert with check (true);

-- Confessions are only readable (reveal mode handled in app logic)
create policy "confessions_public_read" on confessions
  for select using (true);

-- No one can update or delete confessions via client
create policy "confessions_no_update" on confessions
  for update using (false);

create policy "confessions_no_delete" on confessions
  for delete using (false);
