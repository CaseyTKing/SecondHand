begin;
create extension if not exists pgtap with schema extensions;

select plan(16);

-- structure ------------------------------------------------------------------
select has_table('public', 'profiles', 'profiles table exists');
select ok(
  (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass),
  'RLS is enabled on profiles'
);

-- fixtures ---------------------------------------------------------------------
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'a@test.local'),
  ('22222222-2222-2222-2222-222222222222', 'b@test.local');

select is(
  (select count(*)::int from public.profiles
    where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222')),
  2,
  'a profile is created for each new auth user'
);

-- anon -------------------------------------------------------------------------
set local role anon;
select throws_ok(
  $$ select * from public.profiles $$,
  '42501', null,
  'anon cannot read profiles'
);
reset role;

-- user A ---------------------------------------------------------------------------
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', true);

select is(
  (select count(*)::int from public.profiles
    where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222')),
  2,
  'signed-in users can read profiles'
);

select lives_ok(
  $$ update public.profiles set display_name = 'Alice'
     where id = '11111111-1111-1111-1111-111111111111' $$,
  'user can update their own profile'
);
select is(
  (select display_name from public.profiles where id = '11111111-1111-1111-1111-111111111111'),
  'Alice',
  'own update is persisted'
);

update public.profiles set display_name = 'hacked'
  where id = '22222222-2222-2222-2222-222222222222';
select is(
  (select display_name from public.profiles where id = '22222222-2222-2222-2222-222222222222'),
  null,
  'user cannot update another user''s profile'
);

select throws_ok(
  $$ update public.profiles set id = gen_random_uuid()
     where id = '11111111-1111-1111-1111-111111111111' $$,
  '42501', null,
  'user cannot change their profile id'
);
select throws_ok(
  $$ update public.profiles set created_at = now()
     where id = '11111111-1111-1111-1111-111111111111' $$,
  '42501', null,
  'user cannot change created_at'
);
select throws_ok(
  $$ insert into public.profiles (id) values (gen_random_uuid()) $$,
  '42501', null,
  'user cannot insert profiles directly'
);
select throws_ok(
  $$ delete from public.profiles where id = '11111111-1111-1111-1111-111111111111' $$,
  '42501', null,
  'user cannot delete profiles directly'
);
select throws_ok(
  $$ update public.profiles set username = 'Not Valid'
     where id = '11111111-1111-1111-1111-111111111111' $$,
  '23514', null,
  'username format is enforced'
);
select throws_ok(
  $$ update public.profiles set bio = repeat('x', 301)
     where id = '11111111-1111-1111-1111-111111111111' $$,
  '23514', null,
  'bio length is enforced'
);
select lives_ok(
  $$ update public.profiles set username = 'alice_k'
     where id = '11111111-1111-1111-1111-111111111111' $$,
  'valid username is accepted'
);

-- user B -----------------------------------------------------------------------------
select set_config('request.jwt.claims',
  '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}', true);
select throws_ok(
  $$ update public.profiles set username = 'alice_k'
     where id = '22222222-2222-2222-2222-222222222222' $$,
  '23505', null,
  'usernames are unique'
);

select * from finish();
rollback;
