create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  display_name text not null,
  role text not null default 'user',
  password_hash text not null,
  password_changed_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists confessions (
  id uuid primary key default gen_random_uuid(),
  author_user_id uuid not null references users(id) on delete cascade,
  target_user_id uuid not null references users(id) on delete cascade,
  text text not null,
  created_at timestamptz default now(),
  constraint confessions_unique_pair unique(author_user_id, target_user_id),
  constraint confessions_no_self check (author_user_id <> target_user_id)
);

create table if not exists settings (
  id uuid primary key default gen_random_uuid(),
  reveal_mode boolean not null default false,
  updated_at timestamptz default now()
);

insert into settings (reveal_mode)
values (false)
on conflict (id) do nothing;
