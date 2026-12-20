'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { LogOutIcon, UserIcon } from 'lucide-react'
import { clearAdminSession } from '@/lib/admin-auth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

type Account = { name: string; email: string; avatar?: string }
const DEFAULT_USER: Account = { name: 'Administrator', email: 'admin@example.com' }

const ProfileDropdown = () => {
  const [user, setUser] = useState<Account>(DEFAULT_USER)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sms-admin-account')
      if (stored) setUser({ ...DEFAULT_USER, ...JSON.parse(stored) })
    } catch { /* Use the default account label if storage is unavailable. */ }
  }, [])
  const initials = user.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant='ghost' size='icon' className='relative rounded-full hover:bg-transparent' />}>
        <Avatar>{user.avatar ? <img src={user.avatar} alt='Profile' className='size-full rounded-full object-cover' /> : <AvatarFallback>{initials || 'AD'}</AvatarFallback>}</Avatar>
        <span className='ring-card absolute right-0 bottom-0 block size-2 rounded-full bg-green-600 ring-2' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-60'>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='flex items-center gap-3 px-2 py-2.5 font-normal'>
            <Avatar className='size-10'>{user.avatar ? <img src={user.avatar} alt='Profile' className='size-full rounded-full object-cover' /> : <AvatarFallback>{initials || 'AD'}</AvatarFallback>}</Avatar>
            <div className='flex min-w-0 flex-1 flex-col items-start'><span className='text-foreground truncate text-sm font-semibold'>{user.name}</span><span className='text-muted-foreground w-full truncate text-xs'>{user.email}</span></div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href='/pages/user-profile?view=profile' />}><UserIcon /><span>My Account</span></DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant='destructive' onClick={() => { clearAdminSession(); window.location.assign('/pages/auth/login') }}><LogOutIcon /><span>Sign out</span></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileDropdown
