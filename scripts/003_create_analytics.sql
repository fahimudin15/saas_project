-- Create analytics table
create table if not exists public.analytics (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  metric_name text not null,
  metric_value numeric,
  event_type text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create subscriptions table
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  plan text not null check (plan in ('free', 'pro', 'enterprise')),
  status text not null check (status in ('active', 'canceled', 'past_due')),
  monthly_revenue numeric default 0,
  renewal_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  unique(team_id)
);

-- Enable RLS on analytics
alter table public.analytics enable row level security;
create policy "analytics_select" on public.analytics for select using (exists (
  select 1 from public.teams where id = team_id and (owner_id = auth.uid() or exists (
    select 1 from public.team_members where team_id = teams.id and user_id = auth.uid()
  ))
));
create policy "analytics_insert" on public.analytics for insert with check (exists (
  select 1 from public.teams where id = team_id and owner_id = auth.uid()
));

-- Enable RLS on subscriptions
alter table public.subscriptions enable row level security;
create policy "subscriptions_select" on public.subscriptions for select using (exists (
  select 1 from public.teams where id = team_id and (owner_id = auth.uid() or exists (
    select 1 from public.team_members where team_id = teams.id and user_id = auth.uid()
  ))
));
create policy "subscriptions_update" on public.subscriptions for update using (exists (
  select 1 from public.teams where id = team_id and owner_id = auth.uid()
));
