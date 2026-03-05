import { Button } from "@heroui/button"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { useNavigate } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import { scheduleService } from "../../../../../../service/masterbook/schdule.service"
import { useToast } from "../../../../../../lib/useToast"

const CloseSchedule = ({state, schedule}) => {
    
    const toast = useToast()
    const navigate = useNavigate()
    const mutation = useMutation({
        mutationFn: async (id) => {
            return await scheduleService.close(id)
        },
        onSuccess: () => {
            state.onClose()
            toast.success('Closing schedule success.')
            navigate({to: '/workmaster/schedule', replace: true})
        },
        onError: (er) => {
            toast.error(er.message)
        }
    })
    


    return (
        <ModalComponent
            header={'Closing Schedule'} 
            state={state}
            hideFooter
        >
            <div className="">
                <form action="" className="flex flex-col gap-6" onSubmit={(e) => {
                    e.preventDefault()
                    mutation.mutate(schedule.id)
                }}>
                    <div className="">
                        Apakah kamu yakin ingin mengakhiri tugas/ujian ini?
                    </div>
                    <div className="flex justify-end mb-5">
                        <Button color="primary" variant="shadow" type="submit">Ya, Lanjutkan</Button>
                    </div>
                </form>
            </div>
        </ModalComponent>
    )
}

export default CloseSchedule