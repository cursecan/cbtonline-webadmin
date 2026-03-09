import { Button, Form, Input, useDisclosure } from '@heroui/react'
import React, { useState } from 'react'
import ModalComponent from '../../../../../components/modal/ModalComponent'
import * as z from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { guruService } from '../../../../../service/master/guru.service'
import { useToast } from '../../../../../lib/useToast'

const CreateGuruModal = () => {
    const state = useDisclosure()
    const toast = useToast()
    const schemaForm = z.object({
        email: z.email().toLowerCase(),
        username: z.string().min(5).toLowerCase(),
        first_name: z.string().min(1, 'First name tidka boleh kosong.'),
        last_name: z.string(),
        password: z.string()
    })

    const [form, setForm] = useState({
        username: '',
        email: '',
        first_name: '',
        last_name: '',
        password: 'demo2026'
    })
    const [error, setError] = useState(null)
    const qc = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (payload) => {
            return await guruService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['guru-list']})
            state.onClose()
            setForm({...form, email: '', username: '', first_name: '', last_name: ''})
            setError(null)
        },
        onError: (err) => {
            toast.error(err.data.message)
        }
    })



    const onChangeField = (e) => {
        setError(s => ({...s, [e.target.name]: null}))
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        const result = schemaForm.safeParse(form)        
        if (result.error) {            
            setError(result.error.flatten().fieldErrors)
            return
        }
        
        mutation.mutate(result.data)
    }



  return (
    <ModalComponent
        header={'Daftarkan Guru'}
        state={state}
        formId={'guru-form'}
        triggerButton={<Button color='primary' variant='shadow' onPress={state.onOpen}>Create Guru</Button>}
    >
        <div className="">
            <form action="" onSubmit={handleSubmit} id='guru-form'>
                <div className="flex flex-col gap-5">
                    <Input isInvalid={!!error?.email} errorMessage={error?.email} name="email" value={form.email} onChange={onChangeField} labelPlacement='outside' label="Email" placeholder='myguru@gmail.com' />
                    <Input isInvalid={!!error?.username} errorMessage={error?.username} name='username' value={form.username} onChange={onChangeField} labelPlacement='outside' label="Username" placeholder='myguru'/>
                    <Input isInvalid={!!error?.first_name} errorMessage={error?.first_name} name='first_name' value={form.first_name} onChange={onChangeField} labelPlacement='outside' label="First Name" placeholder='Oniwa'/>
                    <Input name='last_name' value={form.last_name} onChange={onChangeField} labelPlacement='outside' label="Last Name" placeholder='(Optional)'/>
                    <Input labelPlacement="outside" value={form.password} readOnly label="Password" description="* Default password can be change by user."/>
                </div>
            </form>
        </div>

    </ModalComponent>
  )
}

export default CreateGuruModal