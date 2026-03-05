import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Form, Input, useDisclosure } from "@heroui/react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { soalService } from "../../../../../../service/masterbook/soal.service"
import { useToast } from "../../../../../../lib/useToast"
import { Plus } from "lucide-react"


const CreateSoalModal = ({taskId, textTrigger="Create Soal"}) => {
    const state = useDisclosure()
    const toast = useToast()
    const [form, setForm] = useState({
        mastertask: taskId,
        pertanyaan: ''
    })

    const qc = useQueryClient()

    const mutation = useMutation({
        mutationFn: async (payload) => {
            await soalService.create(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', taskId]})
            state.onClose()
            toast.success('Create soal success.')
            setForm({...form, pertanyaan: ''})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })


    return (
        <ModalComponent
            header={'Create Soal'}
            triggerButton={<Button startContent={<Plus size={16} />} variant="shadow" color="primary" onPress={state.onOpen}>{textTrigger}</Button>}
            state={state}
            formId={'create-soal'}
        >
            <div className="">
                <Form 
                    id="create-soal"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate(form)
                    }}
                >
                    <Input
                        label="Pertanyaan"
                        value={form.pertanyaan}
                        onChange={(e) => setForm({...form, pertanyaan:e.target.value})}
                        isRequired
                    />
                </Form>
            </div>
        </ModalComponent>
    )
}

export default CreateSoalModal