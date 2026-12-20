export const ADMIN_TOKEN_KEY = 'sms-admin-token'

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(ADMIN_TOKEN_KEY)
}

export function adminHeaders(headers?: HeadersInit): Headers {
  const result = new Headers(headers)
  const token = getAdminToken()
  if (token) result.set('Authorization', `Bearer ${token}`)
  return result
}

export function clearAdminSession() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY)
    window.localStorage.removeItem('sms-admin-account')
  }
}
