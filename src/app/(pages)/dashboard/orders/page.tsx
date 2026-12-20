'use client'

import { adminHeaders } from '@/lib/admin-auth'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Users, Building2, Search, ArrowRight, UserPlus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api'
type Student = { id:number; full_name:string; email:string; department:string; course:string; created_at:string }

export default function StudentDashboard() {
  const [students, setStudents] = useState<Student[]>([])
  const [total, setTotal] = useState(0)
  const [departments, setDepartments] = useState(0)
  const [connected, setConnected] = useState(false)
  useEffect(() => { fetch(`${API}/students`, { headers: adminHeaders() }).then(r => r.json()).then(d => { setStudents(d.students || []); setTotal(d.total || 0); setDepartments(new Set((d.students || []).map((s:Student) => s.department)).size); setConnected(true) }).catch(() => setConnected(false)) }, [])
  const stats = [
    { title:'Total Students', value:total, icon:Users, note:'Registered student records' },
    { title:'Departments', value:departments, icon:Building2, note:'Departments represented' },
    { title:'Recent Registrations', value:students.filter(s => new Date(s.created_at).toDateString() === new Date().toDateString()).length, icon:UserPlus, note:'Added today' },
  ]
  return <div className='space-y-6'>
    <div><p className='text-sm text-muted-foreground'>Overview</p><h1 className='text-2xl font-semibold tracking-tight'>Student Dashboard</h1><p className='mt-1 text-sm text-muted-foreground'>Manage registrations and monitor student records.</p></div>
    {!connected && <p className='rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200'>Backend is not connected. Start the Flask API and MySQL database to load live records.</p>}
    <div className='grid gap-4 md:grid-cols-3'>{stats.map(s => <Card key={s.title}><CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'><CardTitle className='text-sm font-medium text-muted-foreground'>{s.title}</CardTitle><s.icon className='size-4 text-muted-foreground'/></CardHeader><CardContent><div className='text-3xl font-semibold'>{s.value}</div><p className='mt-1 text-xs text-muted-foreground'>{s.note}</p></CardContent></Card>)}</div>
    <div className='grid gap-4 lg:grid-cols-[1.6fr_1fr]'><Card><CardHeader className='flex flex-row items-center justify-between'><CardTitle>Recent Registrations</CardTitle><Link href='/students/list' className='text-sm text-primary hover:underline'>View all <ArrowUpRight className='inline size-4'/></Link></CardHeader><CardContent><div className='overflow-x-auto'><table className='w-full text-sm'><thead><tr className='border-b text-left text-muted-foreground'><th className='pb-3 font-medium'>Student</th><th className='pb-3 font-medium'>Course</th><th className='pb-3 font-medium'>Department</th></tr></thead><tbody>{students.slice(0,6).map(s=><tr key={s.id} className='border-b last:border-0'><td className='py-3'><div className='font-medium'>{s.full_name}</div><div className='text-xs text-muted-foreground'>{s.email}</div></td><td className='py-3'>{s.course}</td><td className='py-3'>{s.department}</td></tr>)}</tbody></table>{students.length===0 && <div className='py-10 text-center text-sm text-muted-foreground'>No student registrations yet.</div>}</div></CardContent></Card>
    <Card><CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader><CardContent className='space-y-3'><Link href='/students/list' className='flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50'><span className='flex items-center gap-3'><Search className='size-5 text-muted-foreground'/> <span><span className='block font-medium'>Manage Students</span><span className='text-xs text-muted-foreground'>Search, edit or remove records</span></span></span><ArrowRight className='size-4'/></Link><p className='rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground'>Public registration form: <a className='font-medium text-primary underline' href='/student-registration' target='_blank' rel='noreferrer'>Open registration portal</a></p></CardContent></Card></div>
  </div>
}
