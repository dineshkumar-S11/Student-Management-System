import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export default function RegistrationSuccessPage() {
  return (
    <main className='flex min-h-screen items-center justify-center bg-background px-4 py-10'>
      <Card className='w-full max-w-lg text-center'>
        <CardContent className='space-y-5 p-8 sm:p-10'>
          <div className='mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600'><CheckCircle2 className='size-9' /></div>
          <div className='space-y-2'>
            <p className='text-sm font-medium text-primary'>Student Management Portal</p>
            <h1 className='text-2xl font-semibold tracking-tight'>Thank You for Registration!</h1>
            <p className='text-sm leading-6 text-muted-foreground'>Your student registration has been submitted successfully. The administrator will review your details.</p>
          </div>
          <Link href='/student-registration' className='inline-flex h-10 items-center justify-center rounded-md border px-4 text-sm font-medium hover:bg-muted'>Back to registration form</Link>
        </CardContent>
      </Card>
    </main>
  )
}
