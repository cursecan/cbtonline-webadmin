import { Button, Form, Input } from '@heroui/react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import ButtonComponent from '../components/form/ButtonComponent'
import { useState } from 'react'
import { authService } from '../service/auth.service'
import { tokenStore } from '../store/tokenStore'

export const Route = createFileRoute('/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const [form, setForm] = useState({
    identity: '',
    password: ''
  })
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    const res = await authService.login(form)
    tokenStore.setAccessToken(res.data.access)
    navigate({to: '/workmaster/task', replace: true})

    console.log(res);
    
  }

  return <div className='h-screen flex items-center justify-center'>
    <div className="w-100">
      <Form onSubmit={handleLogin}>
        <Input label="Email or Username" value={form.identity} onChange={(e) => setForm({...form, identity: e.target.value})} />
        <Input label="Password" type='password' value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
        <Button type='submit'>Login</Button>
      </Form>
    </div>
  </div>
}
