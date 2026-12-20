'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, CheckCircle2, UserPlus } from 'lucide-react'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api'
const initial = { full_name: '', email: '', phone: '', gender: '', course: '', department: '', college_name: '', state: '', city: '' }

export default function PublicStudentRegistration() {
  const [form, setForm] = useState(initial)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }))
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    setError(false)
    try {
      const response = await fetch(`${API}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Registration could not be completed.')
      window.location.assign('/registration-success')
      setForm(initial)
    } catch (reason) {
      setError(true)
      setMessage(reason instanceof Error ? reason.message : 'Unable to connect to the registration service.')
    } finally {
      setBusy(false)
    }
  }

  const input = (label: string, name: keyof typeof initial, type = 'text') => (
    <label className='space-y-1.5 text-sm'>
      <span className='font-medium'>{label} *</span>
      <input required name={name} type={type} value={form[name]} onChange={update}
        className='h-11 w-full rounded-md border border-input bg-background px-3 outline-none focus:ring-2 focus:ring-ring' />
    </label>
  )
  const select = (label: string, name: keyof typeof initial, options: string[]) => (
    <label className='space-y-1.5 text-sm'>
      <span className='font-medium'>{label} *</span>
      <select required name={name} value={form[name]} onChange={update}
        className='h-11 w-full rounded-md border border-input bg-background px-3'>
        <option value=''>Select {label}</option>
        {options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )

  return (
    <main className='min-h-screen bg-background px-4 py-10'>
      <div className='mx-auto max-w-4xl space-y-6'>
        <Link href='/pages/auth/login' className='inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground'>
          <ArrowLeft className='size-4' /> Admin sign in
        </Link>
        <header>
          <p className='text-sm font-medium text-primary'>Student Management Portal</p>
          <h1 className='mt-1 text-3xl font-semibold tracking-tight'>Student Registration</h1>
          <p className='mt-2 text-sm text-muted-foreground'>Complete the form below to submit your student registration.</p>
        </header>
        <form onSubmit={submit} className='space-y-6 rounded-xl border bg-card p-5 sm:p-8'>
          <section className='space-y-1'>
            <h2 className='font-semibold'>Personal Information</h2>
            <p className='text-sm text-muted-foreground'>Basic student contact details</p>
          </section>
          <div className='grid gap-5 sm:grid-cols-2'>
            {input('Full Name', 'full_name')}
            {input('Email Address', 'email', 'email')}
            {input('Mobile Number', 'phone', 'tel')}
            {select('Gender', 'gender', ['Male', 'Female', 'Other', 'Prefer not to say'])}
          </div>
          <div className='border-t pt-5'>
            <h2 className='font-semibold'>Academic Information</h2>
            <p className='text-sm text-muted-foreground'>Course and institution details</p>
          </div>
          <div className='grid gap-5 sm:grid-cols-2'>
            {select('Course', 'course', ['B.E.', 'B.Tech', 'B.Sc', 'BCA', 'M.E.', 'M.Tech', 'M.Sc', 'MCA', 'Other'])}
            {input('Department / Branch', 'department')}
            {input('College Name', 'college_name')}
            {input('State', 'state')}
            {input('City', 'city')}
          </div>
          {message && <p role='status' className={`rounded-md p-3 text-sm ${error ? 'bg-destructive/10 text-destructive' : 'bg-emerald-500/10 text-emerald-700'}`}>
            {!error && <CheckCircle2 className='mr-2 inline size-4' />}{message}
          </p>}
          <div className='flex justify-end border-t pt-5'>
            <button disabled={busy} className='inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-60'>
              <UserPlus className='size-4' />{busy ? 'Submitting...' : 'Submit Registration'}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
