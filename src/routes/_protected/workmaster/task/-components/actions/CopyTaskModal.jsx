
import ModalComponent from '../../../../../../components/modal/ModalComponent'
import { Form, Input } from '@heroui/react'
import SelectComponent from '../../../../../../components/form/SelectComponent'
import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { taskService } from '../../../../../../service/masterbook/task.service'
import { useToast } from '../../../../../../lib/useToast'
import { useNavigate } from '@tanstack/react-router'
import { kelasService } from '../../../../../../service/master/kelas.service'

const CopyTaskModal = ({state, task}) => {
    const [formTask, setFormTask] = useState({
        ...task, kelas: task.kelas.id, semester: String(task.semester)
    })
    const toast = useToast()
    const navigate = useNavigate()

    const {data: dataKelas} = useQuery({
        queryKey: ['master.kelas_list'],
        queryFn: () => kelasService.getList()
    })

    const kelasOption = dataKelas?.data.results.map(i => ({...i, label:`Kelas ${i.display_kelas}`}))
    const semesterOption = [
        {id: '1', label: 'Semester I'},
        {id: '2', label: 'Semester II'}
    ]

    const copyMutation = useMutation({
        mutationFn: async ({id, payload}) => {
            return await taskService.copy(id, payload)
        },
        onSuccess: (res) => {
            toast.success('Berhasil membuat copy task.')
            state.onClose()
            navigate({to: `/workmaster/task/${res.data.id}`})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })
    return (
            <ModalComponent
                state={state}
                header={'Copy Task'}
                formId={'copy-task'}
            >
                <div className="">
                    <div className="mb-6 text-foreground">
                        Copy tugas akan membuat task baru tanpa merubah isi soal dan jawaban.
                    </div>
                    <Form id="copy-task" className="space-y-2"
                        onSubmit={(e) => {
                            e.preventDefault()
                            copyMutation.mutate({
                                id: task.id,
                                payload: formTask
                            })
                        }}
                    >
                        <Input
                            label="Mata Pelajaran"
                            isRequired
                            isReadOnly
                            value={formTask.mapel}
                        />
                        <Input
                            label="Deskripsi"
                            value={formTask.description}
                            description="Deskripsikan task / tugas yang kamu buat."
                            onChange={(e) => setFormTask({...formTask, description: e.target.value})}
                        />
                        <SelectComponent
                            isRequired
                            label='Kelas'
                            value={formTask.kelas}
                            dataOptions={kelasOption}
                            description=""
                            onChange={(e) => setFormTask({...formTask, kelas: e.target.value})}
                        />
                        <SelectComponent
                            isRequired 
                            label={'Semester'}
                            value={formTask.semester}
                            dataOptions={semesterOption}
                            onChange={(e) => setFormTask({...formTask, semester: e.target.value})}
                        />
                    </Form>
                </div>
            </ModalComponent>
    )
}

export default CopyTaskModal