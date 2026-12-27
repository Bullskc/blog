-- 기존 정책: 로그인한 모든 사용자(authenticated)가 posts에 insert 가능
--   "Authenticated users can insert posts" ... with check (true)
-- 변경 정책: app_metadata.role = 'admin'인 관리자만 insert 가능
--
-- 주의: app_metadata는 사용자가 직접 수정할 수 없는 값이며,
--       Supabase 대시보드(Auth > Users > 사용자 > App Metadata) 또는
--       아래와 같은 SQL로 관리자 계정에 role을 부여한 뒤 다시 로그인해야 JWT에 반영됩니다.
--   update auth.users
--   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', 'admin')
--   where email = '<관리자 이메일>';

drop policy if exists "Authenticated users can insert posts" on public.posts;

create policy "Admins can insert posts"
on public.posts for insert
to authenticated
with check (
  coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
);
