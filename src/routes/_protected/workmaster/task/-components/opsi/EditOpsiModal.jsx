import { Pencil, Plus } from "lucide-react"
import IconButton from "../../../../../../components/form/IconButton"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Button, Form, Input, useDisclosure } from "@heroui/react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { optionService } from "../../../../../../service/masterbook/option.service"
import { useParams } from "@tanstack/react-router"
import { useToast } from "../../../../../../lib/useToast"

const EditOpsiModal = ({ops, soalId}) => {
    
    const taskId = useParams({from: '/_protected/workmaster/task/$id'})
    const state = useDisclosure()
    const [form, setForm] = useState({
        ...ops, soal: soalId
    })

    const qc = useQueryClient()
    const toast = useToast()
    const mutation = useMutation({
        mutationFn: async ({id, payload}) => {
            await optionService.update(id, payload)
        },
        onSuccess: () => {
            qc.invalidateQueries(['task-soals', taskId])  
            state.onClose()
            toast.success('Opsi jawaban berhasil disimpan.')
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })
    
    return (
        <ModalComponent
            triggerButton={<IconButton 
                onPress={state.onOpen}
                icon={<Pencil size={16} />} >
            </IconButton>}
            state={state}
            header={'Update Opsi'}
            formId={'ops-form'}
        >
            <div className="">
                <Form
                    id="ops-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate({id: ops.id, payload:form})
                    }}
                >
                    <Input
                        value={form.text}
                        label="Jawaban"
                        isRequired
                        onChange={(e) => setForm({...form, text: e.target.value})}
                    />
                </Form>
            </div>
        </ModalComponent>
    )
}

export default EditOpsiModal