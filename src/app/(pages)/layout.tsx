'use client'

import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'

import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import { SidebarInset } from '@/components/ui/sidebar'
import { Toaster } from '@/components/ui/sonner'
import AdminGate from '@/components/auth/AdminGate'

// Sidebar uses viewport-dependent state. Loading it only in the browser keeps
// the server HTML and the first client render consistent.
const Sidebar = dynamic(() => import('@/components/layout/Sidebar'), {
  ssr: false,
  loading: () => null
})

const PagesLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <AdminGate>
    <div className='flex h-full w-full min-w-0'>
      <Sidebar />
      <SidebarInset className='flex min-w-0 flex-1 flex-col'>
        <Header />
        <main className='mx-auto size-full max-w-360 flex-1 px-4 py-6 sm:px-6'>
          {children}
        </main>
        <Toaster />
        <Footer />
      </SidebarInset>
    </div>
    </AdminGate>
  )
}

export default PagesLayout
