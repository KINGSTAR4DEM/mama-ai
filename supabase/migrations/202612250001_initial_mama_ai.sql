create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  city text,
  goal text,
  language text default 'English',
  christian_mode boolean default true,
  plan text not null default 'free',
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','mama')),
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.mood_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mood text not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.payment_events (
  reference text primary key,
  status text not null,
  amount bigint,
  currency text,
  customer_email text,
  plan text not null,
  recipient text,
  provider_payload jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.messages enable row level security;
alter table public.mood_entries enable row level security;
alter table public.payment_events enable row level security;

create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users read own messages" on public.messages for select using (auth.uid() = user_id);
create policy "Users insert own messages" on public.messages for insert with check (auth.uid() = user_id);

create policy "Users read own moods" on public.mood_entries for select using (auth.uid() = user_id);
create policy "Users insert own moods" on public.mood_entries for insert with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
