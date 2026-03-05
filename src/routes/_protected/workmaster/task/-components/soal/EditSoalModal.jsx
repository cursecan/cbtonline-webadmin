import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Card, CardBody, CardFooter, CardHeader, Form, Input, useDisclosure } from "@heroui/react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { soalService } from "../../../../../../service/masterbook/soal.service"
import { useToast } from "../../../../../../lib/useToast"
import { Pencil, Trash2 } from "lucide-react"
import IconButton from "../../../../../../components/form/IconButton"


const EditSoalModal = ({soal}) => {    
    const [form, setForm] = useState({...soal})

    const state = useDisclosure()
    const toast = useToast()
    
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
                        mutation.mutate({id: soal.id, payload: form})
                    }}
                >
                    <Input
                        label="Pertanyaan"
                        value={form.pertanyaan}
                        onChange={(e) => setForm({...form, pertanyaan: e.target.value})}
                        isRequired
                    />

                    {
                        form.thumbnail && (
                            <Card className="mt-5">
                                <CardBody>
                                    <img className="w-auto h-auto" src={form.image} alt="" />
                                </CardBody>
                                <CardFooter className="justify-end">
                                    <IconButton onPress={() => setForm({...form, image: '', thumbnail: ''})} size="sm" variant="light" color="danger" icon={<Trash2 size={20} />} />
                                </CardFooter>
                            </Card>
                        )
                    }
                </Form>
            </div>
        </ModalComponent>
    )
}

export default EditSoalModal