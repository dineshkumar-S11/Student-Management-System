'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api'

const LoginForm = () => {
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch(`${API}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Unable to sign in.')
      window.localStorage.setItem('sms-admin-token', data.token)
      window.localStorage.setItem('sms-admin-account', JSON.stringify({ name: data.name, email: data.email }))
      const next = new URLSearchParams(window.location.search).get('next')
      router.replace(next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard/orders')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to connect to the login service.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <FieldGroup className='gap-4'>
        <Field className='gap-2'>
          <FieldLabel htmlFor='adminEmail'>Administrator email</FieldLabel>
          <Input id='adminEmail' type='email' autoComplete='username' required value={email} onChange={e => setEmail(e.target.value)} placeholder='Enter administrator email' />
        </Field>
        <Field className='w-full gap-2'>
          <FieldLabel htmlFor='adminPassword'>Password</FieldLabel>
          <InputGroup>
            <InputGroupInput id='adminPassword' autoComplete='current-password' required value={password} onChange={e => setPassword(e.target.value)} type={isVisible ? 'text' : 'password'} placeholder='Enter administrator password' />
            <InputGroupAddon align='inline-end' className='pr-1.5'>
              <Button type='button' variant='ghost' size='icon' onClick={() => setIsVisible(v => !v)} className='text-muted-foreground rounded-l-none hover:bg-transparent'>
                {isVisible ? <EyeOffIcon /> : <EyeIcon />}<span className='sr-only'>{isVisible ? 'Hide password' : 'Show password'}</span>
              </Button>
            </InputGroupAddon>
          </InputGroup>
        </Field>
        {error && <p role='alert' className='rounded-md bg-destructive/10 p-3 text-sm text-destructive'>{error}</p>}
        <Button className='w-full' type='submit' disabled={busy}>{busy ? 'Signing in...' : 'Sign in as Administrator'}</Button>
        <p className='text-center text-sm text-muted-foreground'>Student registration? <a href='/student-registration' className='font-medium text-foreground underline underline-offset-4'>Open registration form</a></p>
      </FieldGroup>
    </form>
  )
}

export default LoginForm
