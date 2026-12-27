import type { User } from '@supabase/supabase-js'

/**
 * 관리자 권한 판별 유틸리티.
 *
 * - Supabase Auth 사용자 메타데이터의 app_metadata.role === 'admin' 이면 관리자.
 *   (app_metadata는 사용자가 직접 수정할 수 없고 서버/대시보드에서만 설정 가능)
 * - 또는 환경변수 ADMIN_EMAILS(쉼표 구분) / ADMIN_EMAIL에 등록된 이메일이면 관리자.
 *
 * 허용 목록이 비어 있으면 누구도 관리자로 인정하지 않는다(fail closed).
 */
export function getAdminEmails(): string[] {
  const raw = [process.env.ADMIN_EMAILS, process.env.ADMIN_EMAIL]
    .filter(Boolean)
    .join(',')

  return Array.from(
    new Set(
      raw
        .split(',')
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean)
    )
  )
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false
  const admins = getAdminEmails()
  if (admins.length === 0) return false
  return admins.includes(email.trim().toLowerCase())
}

export function isAdminUser(
  user: Pick<User, 'email' | 'app_metadata'> | null | undefined
): boolean {
  if (!user) return false
  if (user.app_metadata?.role === 'admin') return true
  return isAdminEmail(user.email)
}
