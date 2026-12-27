create table public.trip_joins (
  user_id uuid not null references auth.users (id) on delete cascade,
  trip_slug text not null check (char_length(trip_slug) <= 100),
  created_at timestamptz not null default now(),
  primary key (user_id, trip_slug)
);

alter table public.trip_joins enable row level security;

create policy "read own requests" on public.trip_joins
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own request" on public.trip_joins
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "cancel own request" on public.trip_joins
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, delete on public.trip_joins to authenticated;
