import { Button, Form, Input, useDisclosure } from "@heroui/react"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import SelectComponent from "../../../../../../components/form/SelectComponent"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { kelasService } from "../../../../../../service/master/kelas.service"
import { useState } from "react"
import { taskService } from "../../../../../../service/masterbook/task.service"
import { useToast } from "../../../../../../lib/useToast"

const CreateTaskModal = () => {
    const state = useDisclosure()
    const [form, setForm] = useState({
        mapel: '',
        description: '',
        kelas: '',
        semester: ''
    })
    
    const semesterOpt = [
        {id: '1', label: 'Semester 1'},
        {id: '2', label: 'Semester 2'}
    ]

    const toast = useToast()

    const queryClient = useQueryClient()

    const {data: dataKelas} = useQuery({
        queryKey: ['master.kelas_list'],
        queryFn: () => kelasService.getList()
    })

    const kelasOption = dataKelas?.data.results.map(i => ({...i, label:`Kelas ${i.display_kelas}`}))
    const mutation = useMutation({
        mutationFn: async (payload) => {
            await taskService.create(payload)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['tasks']})
            state.onClose()
            toast.success('Tugas berhasil disimpan.')
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })

    return (
        <ModalComponent
            header={'Create Task'}
            state={state}
            formId={'task-form'}
            triggerButton={<Button variant="shadow" color="primary" onPress={state.onOpen}>Create Task</Button>}
        >
            <div className="">
                <Form 
                    id="task-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate(form)
                    }}
               >
                    <div className="flex flex-col w-full gap-5">
                        <Input
                            value={form.mapel}
                            onChange={(e) => setForm({...form, mapel:e.target.value})}
                            label="Mata Pelajaran"
                            labelPlacement="outside"
                            placeholder="Matematika"
                            name="mapel"
                            isRequired
                        />
                        <Input
                            value={form.description}
                            onChange={(e) => setForm({...form, description:e.target.value})}
                            label="Deskripsi"
                            labelPlacement="outside"
                            placeholder="(Opsional)"
                            name="description"
                        />
                        <SelectComponent 
                            value={form.kelas}
                            onChange={(e) => setForm({...form, kelas:e.target.value})}
                            label={'Kelas'}
                            dataOptions={kelasOption}
                            placeholder="Pilih kelas"
                            name="kelas"
                            isRequired
                        />
                        <SelectComponent
                            value={form.semester}
                            onChange={(e) => setForm({...form, semester:e.target.value})}
                            label={'Semester'}
                            dataOptions={semesterOpt}
                            placeholder="Pilih semester"
                            name="semester"
                            isRequired
                        />
                    </div>
                </Form>
            </div>
        </ModalComponent>
    )
}

export default CreateTaskModal