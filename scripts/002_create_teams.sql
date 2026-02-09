-- Create teams table
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create team members table
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text default 'member' check (role in ('admin', 'member', 'viewer')),
  joined_at timestamp with time zone default timezone('utc'::text, now()),
  unique(team_id, user_id)
);

-- Enable RLS on teams
alter table public.teams enable row level security;
create policy "users_select_own_teams" on public.teams for select using (auth.uid() = owner_id or exists (
  select 1 from public.team_members where team_id = teams.id and user_id = auth.uid()
));
create policy "users_insert_teams" on public.teams for insert with check (auth.uid() = owner_id);
create policy "users_update_own_teams" on public.teams for update using (auth.uid() = owner_id);
create policy "users_delete_own_teams" on public.teams for delete using (auth.uid() = owner_id);

-- Enable RLS on team_members
alter table public.team_members enable row level security;
create policy "team_members_select" on public.team_members for select using (exists (
  select 1 from public.teams where id = team_id and (owner_id = auth.uid() or exists (
    select 1 from public.team_members where team_id = teams.id and user_id = auth.uid()
  ))
));
create policy "team_members_insert" on public.team_members for insert with check (exists (
  select 1 from public.teams where id = team_id and owner_id = auth.uid()
));
create policy "team_members_update" on public.team_members for update using (exists (
  select 1 from public.teams where id = team_id and owner_id = auth.uid()
));
create policy "team_members_delete" on public.team_members for delete using (exists (
  select 1 from public.teams where id = team_id and owner_id = auth.uid()
));
