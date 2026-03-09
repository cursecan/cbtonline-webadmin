import { Button, DatePicker, Form, useDisclosure } from "@heroui/react"
import ModalComponent from "../../../../../../components/modal/ModalComponent"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { getLocalTimeZone, isWeekend, now } from "@internationalized/date"
import dayjs from "dayjs"
import { useLocale } from "@react-aria/i18n"
import { useToast } from "../../../../../../lib/useToast"
import { scheduleService } from "../../../../../../service/masterbook/schdule.service"
import { useNavigate } from "@tanstack/react-router"

const CreateScheduleModal = ({task, disableTrigger=true}) => {
    const navigate = useNavigate()
    const state = useDisclosure()
    const { locale } = useLocale()
    const toast = useToast()
    const nextDay =  now(getLocalTimeZone()).add({days: 1})

    const [nowdays, setNowDays] = useState(nextDay)
    
    // const qc = useQueryClient()


    const isDateUnavailable = (date) => {
        return (isWeekend(date, locale) || date <= nowdays.date)
    }

    const mutation = useMutation({
        mutationFn: async (payload) => {
            return await scheduleService.create(payload)
        },
        onSuccess: () => {
            state.onClose()
            toast.success('Schdule tugas berhasil dibuat.')
            navigate({to: '/workmaster/schedule', replace: true})
        },
        onError: (er) => {
            toast.error(er.message)
        }
    })


    return (
        <ModalComponent
            header={'Submit Schedule'}
            triggerButton={
                <Button isDisabled={disableTrigger} onPress={state.onOpen} variant='shadow' color='secondary'>
                    Submit Schedule
                </Button>
            }
            state={state}
            formId={'schedule-form'}
        >
            <div className="">
                <Form id="schedule-form" onSubmit={(e) => {
                    e.preventDefault()
                    mutation.mutate({
                        mastertask: task.id,
                        start_date: dayjs(nowdays.toDate()).format('YYYY-MM-DDTHH:mm:00')
                    })
                }}>
                    <DatePicker
                        label="Schedule Date"
                        isRequired
                        hideTimeZone
                        showMonthAndYearPickers
                        onChange={setNowDays}
                        value={nowdays}
                        isDateUnavailable={isDateUnavailable}
                        description="Jadwal pelaksanaan tugas / ujian."
                    />
                </Form>
            </div>
        </ModalComponent>
    )
}

export default CreateScheduleModal