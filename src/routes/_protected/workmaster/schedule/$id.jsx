import { useQuery } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { scheduleService } from '../../../../service/masterbook/schdule.service'
import { Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip, useDisclosure } from '@heroui/react'
import dayjs from 'dayjs'
import { Clock } from 'lucide-react'
import ScheduleActions from './-components/ScheduleActions'
import SoalSchedule from './-components/SoalSchedule'
import QRCode from 'react-qr-code'
import { getFallbackName } from '../../../../lib/common'
import ModalComponent from '../../../../components/modal/ModalComponent'
import { formatFullDate } from '../../../../lib/dayFormat'

export const Route = createFileRoute('/_protected/workmaster/schedule/$id')({
  component: RouteComponent,
})

function RouteComponent() {
    const { id } = useParams({from: '/_protected/workmaster/schedule/$id'})
    const pesertaState = useDisclosure()

    const {data:dataSchedule, isLoading: loadingSchedule} = useQuery({
        queryKey: ['schedule', id],
        queryFn: async () => {
            return await scheduleService.detail(id)
        },
        select: (data) => data.data,
    })

    const {data:peserta, isLoading: loadingPeserta} = useQuery({
        queryKey: ['schedule_peserta', id],
        queryFn: async () => {
            return await scheduleService.peserta(id)
        },
        select: (data) => data.data,
    })

    const {data:dataSoal,isLoading: loadingSoal} = useQuery({
        queryKey: ['schedule-soals', id],
        queryFn: async () => {
            return await scheduleService.soal(id)
        },
        select: (data) => data.data,
    })


    const loading = loadingPeserta || loadingSchedule || loadingSoal

    if (loading) {
        return null
    }
    
    return (
        <div className="flex flex-col gap-8">
            <div className="px-6 flex items-center justify-between">
                <div className="">
                    <div className="text-2xl font-bold text-secondary">Schedule</div>
                    Lodi numquam asperiores eos totam? Dignissimos eveniet pariatur, consectetur eum neque nam optio?
                </div>
                <div className="">
                    <Chip variant='shadow' color='primary'>{dataSchedule.status.message}</Chip>
                </div>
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
                            <QRCode title='Scan Me' size={120} id='qrimg' value={dataSchedule.id} />
                        </div>
                        <div className="text-center space-y-5">
                            <div className="text-2xl font-light">{dataSchedule.mastertask.mapel}</div>
                            <div className="text-foreground-500">{dataSchedule.mastertask.description || 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.'}</div>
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
                    <CardFooter className='justify-end'>
                        <ScheduleActions schedule={dataSchedule} soal={dataSoal} />
                    </CardFooter>
                </Card>

                <div className="flex-1 flex flex-col gap-5">
                    <div className="">
                        <Card>
                            <CardBody>
                                {/* <div className="">Peserta</div> */}
                                    <div className="flex items-center">
                                        <div className="">
                                            <Button onPress={pesertaState.onOpen} isDisabled={peserta.length === 0} color='secondary' variant='shadow'>Lihat Peserta</Button>
                                        </div>
                                        <div className="flex flex-1 items-center flex-row-reverse">
                                            {
                                                peserta.slice(0,10).map((i, index) => {
                                                    return (
                                                        <Tooltip size='sm' content={i.peserta.display_name}>
                                                            <Avatar className={ index < 9 && '-ml-5'} key={index} fallback={getFallbackName(i.peserta.display_name)} isBordered />
                                                        </Tooltip>
                                                    )
                                                })
                                            }
                                            <div className="text-sm mr-8 text-purple-900 font-light italic">
                                                {
                                                    peserta.length > 10 && <a href='#' className=''>+23 More</a>
                                                }
                                            </div>
                                        </div>
                                    
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    <SoalSchedule soal={dataSoal} />
                </div>
            </div>



            <ModalComponent size="4xl" header={'List Peserta'} hideFooter state={pesertaState}>
                <Table className='mb-5'>
                    <TableHeader>
                        <TableColumn>Peserta</TableColumn>
                        <TableColumn>Kelas</TableColumn>
                        <TableColumn>Start</TableColumn>
                        <TableColumn>Finish</TableColumn>
                        <TableColumn>Score</TableColumn>
                    </TableHeader>
                    <TableBody>
                        {
                            peserta?.map(i => {
                                return (
                                    <TableRow key={i.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar size='sm' fallback={getFallbackName(i.peserta.display_name)} />
                                                <div className="">
                                                    <div className="capitalize">{i.peserta.display_name}</div>
                                                    <div className="">@{i.peserta.username}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            { i.subkelas.display_kelas }
                                        </TableCell>
                                        <TableCell>
                                            { i.start_date ? formatFullDate(i.start_date) : '-'}
                                        </TableCell>
                                        <TableCell>
                                            { i.end_date ? formatFullDate(i.end_date) : '-'}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end">
                                                <Chip size='sm' variant='flat'>{i.score}</Chip>
                                            </div>
                                        </TableCell>
                                    </TableRow>

                                )
                            })
                        }
                    </TableBody>
                </Table>
            </ModalComponent>
        </div>
    )
}