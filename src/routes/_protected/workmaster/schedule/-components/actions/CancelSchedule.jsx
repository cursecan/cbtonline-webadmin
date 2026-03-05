import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { useNavigate } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import { scheduleService } from "../../../../../../service/masterbook/schdule.service"
import { useToast } from "../../../../../../lib/useToast"

const CancelSchedule = ({state, schedule}) => {
    
    const toast = useToast()
    const navigate = useNavigate()
    const mutation = useMutation({
        mutationFn: async (id) => {
            return await scheduleService.cancel(id)
        },
        onSuccess: () => {
            state.onClose()
            toast.success('Canceling schedule success.')
            navigate({to: `/workmaster/task/${schedule.mastertask.id}`, replace: true})
        },
        onError: (er) => {
            toast.error(er.message)
        }
    })
    


    return (
        <ModalComponent
            header={'Cancel Schedule'} 
            state={state}
            hideFooter
        >
            <div className="">
                <form action="" className="flex flex-col gap-6" onSubmit={(e) => {
                    e.preventDefault()
                    mutation.mutate(schedule.id)
                }}>
                    <div className="">
                        Apakah kamu yakin ingin membatalkan schedule? Status akan kembali menjadi <q className="italic text-foreground-500">Draft</q>
                    </div>
                    <div className="flex justify-end mb-5">
                        <Button type="submit">Ya, Batalkan</Button>
                    </div>
                </form>
            </div>
        </ModalComponent>
    )
}

export default CancelSchedule