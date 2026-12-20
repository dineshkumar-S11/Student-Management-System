'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { UserRound, Save, Camera, KeyRound } from 'lucide-react'

type Account = { name: string; email: string; avatar: string }
const DEFAULT_ACCOUNT: Account = { name: 'Administrator', email: 'admin@example.com', avatar: '' }

export default function UserProfilePage() {
  const [account, setAccount] = useState<Account>(DEFAULT_ACCOUNT)
  const [saved, setSaved] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('sms-admin-account')
      if (stored) setAccount({ ...DEFAULT_ACCOUNT, ...JSON.parse(stored) })
    } catch {
      // Keep defaults if local storage is unavailable or invalid.
    } finally {
      setLoaded(true)
    }
  }, [])

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.localStorage.setItem('sms-admin-account', JSON.stringify(account))
    setSaved(true)
  }

  const uploadAvatar = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    if (file.size > 2 * 1024 * 1024) {
      window.alert('Please choose an image smaller than 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setAccount(current => ({ ...current, avatar: String(reader.result || '') }))
      setSaved(false)
    }
    reader.readAsDataURL(file)
  }

  if (!loaded) return <div className='mx-auto max-w-3xl' aria-busy='true'>Loading account...</div>

  return (
    <div className='mx-auto max-w-3xl space-y-6'>
      <div>
        <p className='text-sm text-muted-foreground'>Account</p>
        <h1 className='text-2xl font-semibold tracking-tight'>My Account</h1>
        <p className='mt-1 text-sm text-muted-foreground'>Update your administrator profile details.</p>
      </div>
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <div className='flex size-12 items-center justify-center overflow-hidden rounded-full bg-muted'>
              {account.avatar ? <img src={account.avatar} alt='Profile' className='size-full object-cover' /> : <UserRound className='size-6 text-muted-foreground' />}
            </div>
            <div><CardTitle>Account Details</CardTitle><CardDescription>Personal information associated with this account.</CardDescription></div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={save} className='space-y-5'>
            <div className='space-y-2'>
              <Label htmlFor='account-photo'>Profile photo</Label>
              <div className='flex flex-wrap items-center gap-3'>
                <label htmlFor='account-photo' className='inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted'>
                  <Camera className='size-4' /> Upload photo
                </label>
                <input id='account-photo' type='file' accept='image/*' className='sr-only' onChange={uploadAvatar} />
                {account.avatar && <Button type='button' variant='ghost' onClick={() => { setAccount(current => ({ ...current, avatar: '' })); setSaved(false) }}>Remove photo</Button>}
                <span className='text-xs text-muted-foreground'>PNG/JPG, up to 2 MB</span>
              </div>
            </div>
            <div className='space-y-2'><Label htmlFor='account-name'>Full name</Label><Input id='account-name' value={account.name} onChange={e => { setAccount({ ...account, name: e.target.value }); setSaved(false) }} required /></div>
            <div className='space-y-2'><Label htmlFor='account-email'>Email address</Label><Input id='account-email' type='email' value={account.email} onChange={e => { setAccount({ ...account, email: e.target.value }); setSaved(false) }} required /></div>
            <div className='flex items-center gap-3 border-t pt-4'>
              <Button type='submit' className='gap-2'><Save className='size-4' /> Save Changes</Button>
              {saved && <p role='status' className='text-sm text-emerald-600'>Profile saved on this device.</p>}
            </div>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <div className='flex size-10 items-center justify-center rounded-full bg-muted'><KeyRound className='size-5 text-muted-foreground' /></div>
            <div><CardTitle>Password</CardTitle><CardDescription>Administrator sign-in security.</CardDescription></div>
          </div>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>Password changes are not enabled yet because this project does not currently have a secure administrator authentication backend. The profile name, email and photo can be updated above; password changes should only be enabled together with server-side authentication and password hashing.</p>
        </CardContent>
      </Card>
    </div>
  )
}
