import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { Form, useDisclosure } from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { soalService } from "../../../../../../service/masterbook/soal.service"
import { useToast } from "../../../../../../lib/useToast"
import { Pencil, Trash } from "lucide-react"


const DeleteSoalModal = ({soal}) => {    
    const state = useDisclosure()
    const toast = useToast()

    const qc = useQueryClient()

    const mutation = useMutation({
        mutationFn: async ({id}) => {
            await soalService.delete(id)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', soal.mastertask]})
            state.onClose()
            toast.success('Delete soal berhasil.')
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })


    return (
        <ModalComponent
            header={'Delete Soal'}
            triggerButton={<Button variant="light" color="danger" isIconOnly onPress={state.onOpen}>
                <Trash size={16} />
            </Button>}
            state={state}
            formId={'create-soal'}
            hideFooter
        >
            <div className="">
                <Form 
                    id="create-soal"
                    onSubmit={(e) => {
                        e.preventDefault()
                        mutation.mutate({id: soal.id})
                    }}
                    className="w-full flex flex-col gap-6 mb-6"
                >
                    <div className="">Apakah kamu yakin mau menghapus soal?</div>
                    <div className="flex justify-end w-full">
                        <Button type="submit" color="danger">Ya, lanjutkan</Button>
                    </div>
                </Form>
            </div>
        </ModalComponent>
    )
}

export default DeleteSoalModal