import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Form, Input, useDisclosure } from "@heroui/react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { soalService } from "../../../../../../service/masterbook/soal.service"
import { useToast } from "../../../../../../lib/useToast"
import { Pencil } from "lucide-react"


const EditSoalModal = ({soal}) => {    
    const state = useDisclosure()
    const toast = useToast()
    const [form, setForm] = useState({
        ...soal
    })

    const qc = useQueryClient()

    const mutation = useMutation({
        mutationFn: async ({id, payload}) => {
            await soalService.update(id, payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', soal.mastertask]})
            state.onClose()
            toast.success('Update soal berhasil disimpan.')
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })


    return (
        <ModalComponent
            header={'Update Soal'}
            triggerButton={<Button variant="light" color="primary" isIconOnly onPress={state.onOpen}>
                <Pencil size={16} />
            </Button>}
            state={state}
            formId={'create-soal'}
        >
            <div className="">
                <Form 
                    id="create-soal"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate({id: soal.id, payload:form})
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

export default EditSoalModal