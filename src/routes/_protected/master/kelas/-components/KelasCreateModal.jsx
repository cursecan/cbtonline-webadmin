import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import ModalComponent from '../../../../../components/modal/ModalComponent'
import { Button, Form, Input, Popover, PopoverContent, PopoverTrigger, useDisclosure } from '@heroui/react'
import { jurusanService } from '../../../../../service/master/jurusan.service'
import SelectComponent from '../../../../../components/form/SelectComponent'
import { useState } from 'react'
import * as z from 'zod'
import { kelasService } from '../../../../../service/master/kelas.service'


const KelasCreateModal = () => {
    const state = useDisclosure()

    const schemaForm = z.object({
        kelas: z.coerce.number().min(1).max(6),
        jurusan: z.string()
    })
    const schemaFormJurusan = z.object({
        nama_jurusan: z.string().min(1, 'Jurusan tidak boleh kosong')
    })
    const [form, setForm] = useState({
        kelas: 1,
        jurusan: ''
    })
    const [formJurusan, setFormJurusan] = useState({
        nama_jurusan: ''
    })
    const [err, setErr] = useState({})
    const [error, setError] = useState({})

    const changeKelasField = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
        setErr(s => {
            if (s) {
                const {[e.target.name]:_, ...res} = s
                return res
            }
            return s
        })
    }

    const changeJurusanField = (e) => {
        setFormJurusan({...form, [e.target.name]: e.target.value})
        setError(s => {
            if (s) {
                const {[e.target.name]:_, ...res} = s
                return res
            }
            return s
        })
    }

    const { data: dataJurusan } = useQuery({
        queryKey: ['jurusan-list'],
        queryFn: async () => await jurusanService.list(),
        select: (data) => {
            return data.data.results.map(i => ({...i, label: i.nama_jurusan}))
        }
    })

    const qc = useQueryClient()

    const mutate = useMutation({
        mutationFn: async (payload) => {
            return await kelasService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['kelas-list']})
            state.onClose()
            setForm({kelas: 1, jurusan: ''})
        }
    })


    const mutateJurusan = useMutation({
        mutationFn: async (payload) => {
            return await jurusanService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['jurusan-list']})
            setFormJurusan({nama_jurusan: ''})
        }
    })


    const handleAddJurusan = () => {
        const result = schemaFormJurusan.safeParse(formJurusan)

        if (result.error) {            
            setError(result.error.flatten().fieldErrors)
            return
        }

        setError(null)
        mutateJurusan.mutate(result.data)
    }




    const handleSave = (e) => {
        e.preventDefault()
        const result = schemaForm.safeParse(form)

        if (result.error) {
            setErr(result.error.flatten().fieldErrors)
            return
        }

        setErr(null)
        mutate.mutate(result.data)
    }


  return (
    <ModalComponent header={'Create Kelas'} formId={'kelas-form'} triggerButton={<Button onPress={state.onOpen} variant='shadow' color='primary'>Create Kelas</Button>} state={state}>
        <Form onSubmit={handleSave} id='kelas-form' className='w-full'>
            <div className="flex flex-col gap-5 w-full">
                <Input type='number' isInvalid={!!err?.kelas} errorMessage={err?.kelas && err?.kelas[0]} value={form.kelas} name='kelas' onChange={changeKelasField} description="Buat kelas 1-6 untuk SD, SMP/SMA 1-3" label={'Kelas'} />
                <div className="">
                    <SelectComponent value={form.jurusan} name="jurusan" onChange={changeKelasField} label={'Jurusan'} dataOptions={dataJurusan} />
                    <div className="flex mt-1 justify-end">
                        <Popover placement='top'>
                            <PopoverTrigger>
                                <button type='button' className='text-sm italic text-purple-600'>Tambah Jurusan</button>
                            </PopoverTrigger>
                            <PopoverContent>
                                <div className="py-4 px-2">
                                    <Input isInvalid={!!error?.nama_jurusan} errorMessage={error?.nama_jurusan && error?.nama_jurusan[0]} name="nama_jurusan" value={formJurusan.nama_jurusan} onChange={changeJurusanField} placeholder='Nama jurusan' />
                                    <Button type='button' onPress={handleAddJurusan} color='primary' className='mt-4'>Add</Button>
                                </div>
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
            </div>
        </Form>
    </ModalComponent>
  )
}

export default KelasCreateModal