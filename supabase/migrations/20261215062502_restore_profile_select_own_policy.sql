-- Restore the profile read policy expected by the client and schema snapshot.
-- A signed-in player can read only their own profile row.
drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);
