import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { scheduleService } from '../../../../service/masterbook/schdule.service'
import { Clock10Icon, Download, QrCode } from 'lucide-react'
import { Badge, Button, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/react'
import dayjs from 'dayjs'
import IconButton from '../../../../components/form/IconButton'

export const Route = createFileRoute('/_protected/workmaster/schedule/')({
  component: RouteComponent,
})

function RouteComponent() {
    const query = useQuery({
        queryKey: ['schedules'],
        queryFn: async () => {
            return await scheduleService.getList()
        }
    })

    if (query.isLoading) {
        return <div className="">Loading...</div>
    }

    const data = query.data.data

    console.log(data);
    

    return (
        <div className="flex flex-col gap-6">
            <div className="px-6 flex gap-4 items-center">
                {/* <Clock10Icon size={30} /> */}
                <div className="">
                    <div className="text-2xl font-bold text-secondary">Scheduling Task</div>
                    <div className="">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, ut?</div>
                </div>
            </div>

            <div className="px-6">
                <Table>
                    <TableHeader>
                        <TableColumn>
                            No
                        </TableColumn>
                        <TableColumn>
                            Jadwal Pelaksanaan
                        </TableColumn>
                        <TableColumn>Judul</TableColumn>
                        <TableColumn>Jumlah Soal</TableColumn>
                        <TableColumn>Semester</TableColumn>
                        <TableColumn>Kelas</TableColumn>
                        <TableColumn>Guru</TableColumn>
                        <TableColumn>Status</TableColumn>
                        <TableColumn align='end'>Aksi</TableColumn>
                    </TableHeader>
                    <TableBody>
                    {
                        data.results.map((i, index) => {
                            return (
                                <TableRow key={index}>
                                    <TableCell>{index+1}</TableCell>
                                    <TableCell>{dayjs(i.start_date).format('DD MMM YYYY HH:mm')}</TableCell>
                                    <TableCell>
                                        <div className="">
                                            <div className="">{i.mastertask.mapel}</div>
                                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, soluta!
                                        </div>
                                    </TableCell>
                                    <TableCell>{i.mastertask.soal_count}</TableCell>
                                    <TableCell>{i.mastertask.semester}</TableCell>
                                    <TableCell>
                                        <div className="">
                                            { i.mastertask.subkelas.map(kelas => {
                                                return (
                                                    <Chip size='sm' color='primary' variant='shadow' key={kelas.id}>{kelas.display_kelas}</Chip>
                                                )
                                            })}
                                        </div>
                                    </TableCell>
                                    <TableCell>{i.mastertask.create_by.username||'-'}</TableCell>
                                    <TableCell>{i.status.message}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-row-reverse">
                                            <Button variant='light'>
                                                <Link to={'$id'} params={{id: i.id}}>View</Link>
                                            </Button>
                                            <IconButton 
                                                isDisabled
                                                variant="light"
                                                icon={<Download size={16} />}
                                            />
                                            <IconButton
                                                variant="light"
                                                icon={<QrCode size={16} />}
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })
                    }
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
