import { useQuery } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { scheduleService } from '../../../../service/masterbook/schdule.service'
import { Badge, Card, CardBody, CardFooter, CardHeader, Chip } from '@heroui/react'
import dayjs from 'dayjs'
import { Clock } from 'lucide-react'
import ScheduleActions from './-components/ScheduleActions'
import SoalSchedule from './-components/SoalSchedule'
import QRCode from 'react-qr-code'

export const Route = createFileRoute('/_protected/workmaster/schedule/$id')({
  component: RouteComponent,
})

function RouteComponent() {
    const { id } = useParams({from: '/_protected/workmaster/schedule/$id'})

    const scheduleQuery = useQuery({
        queryKey: ['schedule', id],
        queryFn: async () => {
            return await scheduleService.detail(id)
        }
    })

    const querySoal = useQuery({
        queryKey: ['schedule-soals', id],
        queryFn: async () => {
            return await scheduleService.soal(id)
        }
    })

    if (scheduleQuery.isLoading || querySoal.isLoading) return null

    const dataSchedule = scheduleQuery?.data.data
    const dataSoal = querySoal?.data.data
    
    
    return (
        <div className="flex flex-col gap-8">
            <div className="px-6">
                <div className="text-2xl font-bold text-secondary">Schedule</div>
                Lodi numquam asperiores eos totam? Dignissimos eveniet pariatur, consectetur eum neque nam optio?
            </div>
            <div className="flex gap-8 items-start px-6">
                <Card className='w-100'>
                    <CardHeader className='bg-stripe-gradient-primary items-center gap-2'>
                        <Clock size={36} color='white'/>
                        <div className="">
                            <div className="text-2xl font-bold text-white">{dayjs(dataSchedule.start_date).format('HH:mm')}</div>
                            <div className="text-white">{dayjs(dataSchedule.start_date).format('DD MMM, YYYY')}</div>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <div className="flex items-center justify-center py-6">
                            <QRCode id='qrimg' value={dataSchedule.id} />
                        </div>
                        <div className="text-center space-y-5">
                            <div className="text-2xl font-light">{dataSchedule.mastertask.mapel}</div>
                            <div className="text-foreground-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</div>
                            <div className="">
                                <div className="italic text-foreground">Semester {dataSchedule.mastertask.semester}</div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="italic">Kelas</div>
                                <div className="flex items-center justify-center gap-2 flex-wrap">
                                    {
                                        dataSchedule.mastertask.subkelas.map(i => {
                                            return (
                                                <Chip color='primary' variant='shadow' key={i.id}>{i.display_kelas}</Chip>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    </CardBody>
                    <CardFooter className='justify-between'>
                        <div className="">
                            <div className="text-sm text-secondary italic">Status</div>
                            <div className="">Lorem ipsum dolor sit amet.</div>
                        </div>
                        <ScheduleActions schedule={dataSchedule} soal={dataSoal} />
                    </CardFooter>
                </Card>

                {
                    !dataSchedule.is_close && (
                        <div className="flex-1">
                            <SoalSchedule soal={dataSoal} />
                        </div>
                    )
                }
            </div>
        </div>
    )
}