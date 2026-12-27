import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { isAdminUser } from '@/utils/admin'

// 관리자 페이지(/admin/*) 서버 사이드 접근 제어
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect(`/login?error=${encodeURIComponent('관리자 로그인이 필요합니다.')}`)
  }

  if (!isAdminUser(user)) {
    redirect(`/login?error=${encodeURIComponent('관리자 권한이 없는 계정입니다.')}`)
  }

  return <>{children}</>
}
