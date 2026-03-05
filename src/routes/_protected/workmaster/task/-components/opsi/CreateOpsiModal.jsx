import { Plus } from "lucide-react"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Button, Form, Input, useDisclosure } from "@heroui/react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { optionService } from "../../../../../../service/masterbook/option.service"
import { useParams } from "@tanstack/react-router"
import { useToast } from "../../../../../../lib/useToast"

const CreateOpsiModal = ({soal}) => {
    const taskId = useParams({from: '/_protected/workmaster/task/$id'})
    const state = useDisclosure()
    const [form, setForm] = useState({
        soal: soal.id,
        text: ''
    })

    const qc = useQueryClient()
    const toast = useToast()
    const mutation = useMutation({
        mutationFn: async (payload) => {
            await optionService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries(['task-soals', taskId])  
            state.onClose()
            toast.success('Opsi jawaban berhasil disimpan.')
            setForm({...form, text: ''})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })
    
    return (
        <ModalComponent
            triggerButton={<Button 
                isDisabled={soal.option_soal.length >= 5}
                onPress={state.onOpen}
                variant="shadow"
                color="secondary" 
                startContent={<Plus size={16} />} >
                Create Opsi
            </Button>}
            state={state}
            header={'Create New Opsi'}
            formId={'ops-form'}
        >
            <div className="">
                <Form
                    id="ops-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate(form)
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

export default CreateOpsiModal