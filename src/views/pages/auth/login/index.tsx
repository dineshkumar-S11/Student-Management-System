import Link from 'next/link'
import Logo from '@/components/shared/Logo'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import LoginForm from '@/views/pages/auth/login/login-form'
import AuthBackgroundShape from '@/assets/svg/auth-background-shape'

const Login = () => (
  <div className='relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8'>
    <div className='absolute'><AuthBackgroundShape /></div>
    <Card className='z-1 w-full gap-6 py-6 sm:max-w-lg'>
      <CardHeader className='gap-6 px-6'>
        <Link href='/student-registration'><Logo className='gap-3' /></Link>
        <div>
          <CardTitle className='mb-2 text-2xl font-semibold'>Administrator Sign In</CardTitle>
          <CardDescription className='text-base'>Sign in to manage student registrations and records.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className='px-6'><LoginForm /></CardContent>
    </Card>
  </div>
)

export default Login
