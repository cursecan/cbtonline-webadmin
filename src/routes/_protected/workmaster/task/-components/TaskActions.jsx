import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownSection, DropdownTrigger, Form, Input, useDisclosure } from "@heroui/react"
import { EllipsisVertical } from "lucide-react"
import ModalComponent from "../../../../../components/modal/ModalComponent"
import SelectComponent from "../../../../../components/form/SelectComponent"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { kelasService } from "../../../../../service/master/kelas.service"
import { useState } from "react"
import { taskService } from "../../../../../service/masterbook/task.service"
import { useToast } from "../../../../../lib/useToast"
import { useNavigate } from "@tanstack/react-router"

const TaskActions = ({task}) => {
    const editState = useDisclosure()
    const copyState = useDisclosure()
    const delState = useDisclosure()
    const toast = useToast()
    const navigate = useNavigate()

    const [formTask, setFormTask] = useState({
        ...task, kelas: task.kelas.id, semester: String(task.semester)
    })

    const {data: dataKelas} = useQuery({
        queryKey: ['master.kelas_list'],
        queryFn: () => kelasService.getList()
    })

    const kelasOption = dataKelas?.data.results.map(i => ({...i, label:`Kelas ${i.display_kelas}`}))
    const semesterOption = [
        {id: '1', label: 'Semester I'},
        {id: '2', label: 'Semester II'}
    ]


    const qc = useQueryClient()
    const taskMutation = useMutation({
        mutationFn: async ({id, payload}) => {
            await taskService.update(id, payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task', task.id]})
            toast.success('Update task berhasil disimpan.')
            editState.onClose()
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })

    const copyMutation = useMutation({
        mutationFn: async ({id, payload}) => {
            return await taskService.copy(id, payload)
        },
        onSuccess: (res) => {
            toast.success('Berhasil membuat copy task.')
            copyState.onClose()
            navigate({to: `/task/${res.data.id}`})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })

    const delMutation = useMutation({
        mutationFn: async (id) => {
            await taskService.delete(id)
        },
        onSuccess: () => {
            toast.success('Berhasil menghapus tugas.')
            navigate({to: '/workmaster/task', replace: true})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })


    return (
        <>
            <Dropdown>
                <DropdownTrigger>
                    <Button variant="bordered" isIconOnly>
                        <EllipsisVertical size={16} />
                    </Button>
                </DropdownTrigger>
                <DropdownMenu variant="flat">
                    <DropdownSection title={'More Actions'}>
                        <DropdownItem onPress={editState.onOpen} key={'edit'} shortcut="E" description="Allows you to edit task">
                            Edit
                        </DropdownItem>
                        <DropdownItem onPress={copyState.onOpen} key={'copy'} shortcut="C" description="Copy the task">
                            Copy
                        </DropdownItem>
                        <DropdownItem onPress={delState.onOpen} className="text-danger" key={'del'} color="danger" shortcut="D" description="Permanent delete task">
                            Delete
                        </DropdownItem>
                    </DropdownSection>
                </DropdownMenu>
            </Dropdown>

            {/* Edit */}
            <ModalComponent
                state={editState}
                header={'Edit'}
                formId={'edit-task'}
            >
                <div className="">
                    <Form 
                        id="edit-task" 
                        className="space-y-2"
                        onSubmit={(e) => {
                            e.preventDefault()
                            taskMutation.mutate({
                                id: task.id,
                                payload: formTask
                            })
                        }}
                    >
                        <Input
                            label="Mata Pelajaran"
                            value={formTask.mapel}
                            onChange={(e) => setFormTask({...formTask, mapel: e.target.value})}
                            isRequired
                        />
                        <Input
                            label="Deskripsi"
                            value={formTask.description}
                            onChange={(e) => setFormTask({...formTask, description: e.target.value})}
                        />
                        <SelectComponent
                            isRequired
                            value={formTask.kelas}
                            onChange={(e) => setFormTask({...formTask, kelas: e.target.value})}
                            label={'Kelas'}
                            dataOptions={kelasOption}
                        />
                        <SelectComponent
                            isRequired
                            value={formTask.semester}
                            onChange={(e) => setFormTask({...formTask, semester: e.target.value})}
                            label={'Semester'}
                            dataOptions={semesterOption}
                        />
                    </Form>
                </div>
            </ModalComponent>


            {/* Copy */}
            <ModalComponent
                state={copyState}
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

            {/* Delete */}
            <ModalComponent
                hideFooter
                state={delState}
                header={'Delete'}
            >
                <div className="">
                    <div className="">Apa kamu yakin akan menghapus tugas ini?</div>
                    <div className="flex justify-end py-6">
                        <Button onPress={() => {
                            delMutation.mutate(task.id)
                        }} variant="shadow" color="danger">Delete</Button>
                    </div>
                </div>
            </ModalComponent>
        </>
    )
}

export default TaskActions