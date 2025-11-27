-- Supabase / PostgreSQL schema
create extension if not exists pgcrypto;

create table users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  email text unique not null,
  password text not null,
  points int default 0,
  created_at timestamptz default now()
);

create table withdraws (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  roblox_username text not null,
  amount int not null,
  status text default 'pending',
  created_at timestamptz default now()
);

create table admins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password text not null,
  created_at timestamptz default now()
);
