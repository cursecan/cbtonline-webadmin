import { Button, Form, Input } from '@heroui/react'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import ButtonComponent from '../components/form/ButtonComponent'
import { useState } from 'react'
import { authService } from '../service/auth.service'
import * as z from 'zod'
import { useToast } from '../lib/useToast'
import { useAuth } from '../auth/AuthProvider'


export const Route = createFileRoute('/login')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
      if (context.auth.isAuthenticated) {
          throw redirect({
            to: "/workmaster/task",
          });
        }
      },
})

function RouteComponent() {
  const { login }= useAuth()

  const schemaForm = z.object({
    identity: z.string().min(1, 'Email tidak boleh kosong'),
    password: z.string().min(1, 'Password tidak boleh kosong')
  })
  const [form, setForm] = useState({
    identity: '',
    password: ''
  })
  const [error, setError] = useState({})
  const navigate = useNavigate()
  const toast = useToast()

  const handleChangeField = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
    setError(s => {
      if (s) {
        const {[e.target.name]: _, ...res} = s
        return res
      }
      return s
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    const data = schemaForm.safeParse(form)
    if (data.error) {
      setError(data.error.flatten().fieldErrors)
      return
    }


    try {
      const res = await authService.login(data.data)
      const {access, user} = res.data
      
      await login(user, access)
      console.log('lewatin login view before redirect');
      
      navigate({to: '/workmaster/task', replace: true})    

    } catch (err) {
      console.log(err.response.data);
      toast.error(err.response.data.detail)
    }
  }

  return <div className='h-screen flex items-center justify-center bg-stone-100'>
    <div className="w-100 bg-white rounded-2xl shadow p-6">
      <div className="mb-10">
        <div className="text-xl font-black text-center">Login</div>
        <div className="text-center">Lorem ipsum dolor sit amet.</div>
      </div>
      <Form onSubmit={handleLogin} className='space-y-6'>
        <Input isInvalid={!!error?.identity} errorMessage={error?.identity && error?.identity[0]} label="Email or Username" name='identity' value={form.identity} onChange={handleChangeField} />
        <Input label="Password" isInvalid={!!error?.password} errorMessage={error?.password && error?.password[0]} type='password' name='password' value={form.password} onChange={handleChangeField} />
        <Button className='w-full' size='lg' color='primary' variant='shadow' type='submit'>Login</Button>
      </Form>
    </div>
  </div>
}
