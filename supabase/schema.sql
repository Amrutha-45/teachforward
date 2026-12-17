-- TeachForward database schema
-- Run this whole file once in Supabase Dashboard > SQL Editor. It is safe to run again.

-- 1. Who is an administrator? ------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
-- No policies: nobody can read or change this table from the website.
-- You add admins yourself in the SQL Editor (see the bottom of this file).

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 2. Registrations -----------------------------------------------------------
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text not null check (char_length(phone) <= 25 and phone ~ '^\+?[0-9 ()-]{7,}$'),
  institution text not null check (char_length(trim(institution)) between 2 and 150),
  designation text not null check (char_length(trim(designation)) between 2 and 100),
  session_id text not null check (char_length(session_id) between 1 and 60),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'waitlisted', 'cancelled'))
);

-- One registration per email address per session.
create unique index if not exists registrations_email_session_idx
  on public.registrations (lower(email), session_id);

alter table public.registrations enable row level security;

-- Column permissions: visitors cannot set id, created_at or status themselves.
revoke all on public.registrations from anon, authenticated;
grant insert (full_name, email, phone, institution, designation, session_id)
  on public.registrations to anon, authenticated;
grant select, delete on public.registrations to authenticated;
grant update (status) on public.registrations to authenticated;

drop policy if exists "Anyone can register" on public.registrations;
create policy "Anyone can register" on public.registrations
  for insert to anon, authenticated with check (status = 'pending');

drop policy if exists "Admins can view registrations" on public.registrations;
create policy "Admins can view registrations" on public.registrations
  for select to authenticated using (public.is_admin());

drop policy if exists "Admins can update registrations" on public.registrations;
create policy "Admins can update registrations" on public.registrations
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete registrations" on public.registrations;
create policy "Admins can delete registrations" on public.registrations
  for delete to authenticated using (public.is_admin());

-- 3. Contact form messages ---------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(trim(subject)) between 2 and 150),
  message text not null check (char_length(trim(message)) between 10 and 2000)
);

alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant insert (name, email, subject, message) on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;

drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message" on public.contact_messages
  for insert to anon, authenticated with check (true);

drop policy if exists "Admins can view messages" on public.contact_messages;
create policy "Admins can view messages" on public.contact_messages
  for select to authenticated using (public.is_admin());

drop policy if exists "Admins can delete messages" on public.contact_messages;
create policy "Admins can delete messages" on public.contact_messages
  for delete to authenticated using (public.is_admin());

-- 4. Make someone an admin ---------------------------------------------------
-- First create the user in Authentication > Users, then run (with their email):
--
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'YOUR-ADMIN-EMAIL@example.com';
