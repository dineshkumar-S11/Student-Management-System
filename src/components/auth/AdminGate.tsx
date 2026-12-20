'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'

export default function AdminGate({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const token = window.localStorage.getItem('sms-admin-token')
    if (!token) {
      router.replace(`/pages/auth/login?next=${encodeURIComponent(pathname)}`)
      return
    }
    setReady(true)
  }, [pathname, router])

  if (!ready) return <div className='flex min-h-screen items-center justify-center text-sm text-muted-foreground'>Checking administrator access...</div>
  return <>{children}</>
}
