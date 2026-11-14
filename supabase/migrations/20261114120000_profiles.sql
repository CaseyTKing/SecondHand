-- profiles: one row per auth user, created automatically on sign-up.
-- Access: signed-in users can read profiles; a user can update only their own,
-- and only the columns granted below. Inserts happen via trigger; deletes
-- cascade from auth.users (in-app account deletion goes through an Edge Function).

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique
    constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text
    constraint profiles_display_name_length check (char_length(display_name) between 1 and 50),
  bio text
    constraint profiles_bio_length check (char_length(bio) <= 300),
  location_city text
    constraint profiles_location_city_length check (char_length(location_city) <= 60),
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Public profile per user. Username is null until onboarding (S1).';
comment on column public.profiles.username is 'Lowercase handle; format mirrored in packages/shared/src/schemas/profile.ts.';
comment on column public.profiles.avatar_path is 'Path in the avatars storage bucket (bucket added in S1).';

-- updated_at ---------------------------------------------------------------
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- create a profile for every new auth user ---------------------------------
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- privileges: start from nothing, grant only what is needed -----------------
revoke all on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (username, display_name, bio, location_city, avatar_path)
  on table public.profiles to authenticated;

-- row level security --------------------------------------------------------
alter table public.profiles enable row level security;

create policy "Signed-in users can read profiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
