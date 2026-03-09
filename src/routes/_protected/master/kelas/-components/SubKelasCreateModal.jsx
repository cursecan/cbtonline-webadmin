import React, { useState } from 'react'
import ModalComponent from '../../../../../components/modal/ModalComponent'
import { Button, Input, Popover, PopoverContent, PopoverTrigger, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, useDisclosure } from '@heroui/react'
import IconButton from '../../../../../components/form/IconButton'
import { Pencil, PencilLineIcon, Plus, Trash } from 'lucide-react'
import * as z from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { subkelasService } from '../../../../../service/master/subkelas.service'



const SubKelasCreateModal = ({kelas}) => {
    const state = useDisclosure()
    const SchemaForm = z.object({
        sub: z.string().min(1, 'Sub kelas tidak boleh kosong'),
        kelas: z.uuid().min(1),
        tahun_ajaran: z.coerce.number()
    })
    const [form, setForm] = useState({
        sub: '',
        kelas: kelas.id,
        tahun_ajaran: 2020
    })
    const [error, setError] = useState({})

    const onChangeField = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
        setError(s => {
            if (s) {
                const {[e.target.name]:_, ...res} = s
                return res
            }
            return s
        })
    }

    const qc = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (payload) => {
            return await subkelasService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['kelas-list']})
            setForm({...form, sub: ''})
        }
    })

    const mutationdel = useMutation({
        mutationFn: async (id) => {
            return await subkelasService.delete(id)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['kelas-list']})
            setForm({...form, sub: ''})
        }
    })


    const handleAddSubkelas = () => {
        const result = SchemaForm.safeParse(form)

        if (result.error) {
            setError(result.error.flatten().fieldErrors)
            return
        }

        setError(null)
        mutation.mutate(result.data)

    }




    return (
        <ModalComponent 
            hideFooter
            header={`Room Kelas ${kelas.display_kelas}`}
            state={state} 
            triggerButton={<IconButton tooltip={'Edit sub kelas / room'} size="sm" variant="light" color="primary" onPress={state.onOpen} icon={<Pencil size={16} />} />}
        >
            <div className="mb-5 space-y-5">
                <div className="flex flex-col gap-1">
                    <Input name='sub' value={form.sub} onChange={onChangeField} isInvalid={!!error?.sub} errorMessage={error?.sub && error?.sub[0]} placeholder='Room' />
                    <Button  onPress={handleAddSubkelas}>Add</Button>
                </div>
                <Table hideHeader removeWrapper>
                    <TableHeader>
                        <TableColumn>Room</TableColumn>
                        <TableColumn>Action</TableColumn>
                    </TableHeader>
                    <TableBody>
                        {
                            kelas.subkelas_kelas.map(i => {
                                return (
                                    <TableRow key={i.id}>
                                        <TableCell>{i.display_kelas}</TableCell>
                                        <TableCell>
                                            <div className="flex justify-end">
                                                <IconButton onPress={() => mutationdel.mutate(i.id)} color='danger' variant="light" icon={<Trash size={16} />} />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </div>
        </ModalComponent>
    )
}

export default SubKelasCreateModal