import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { scheduleService } from '../../../../service/masterbook/schdule.service'
import { Clock10Icon, Download, QrCode } from 'lucide-react'
import { Badge, Button, Chip, Popover, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from '@heroui/react'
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
                        <TableColumn>Peserta</TableColumn>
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
                                            <div className="text-gray-500 text-xs">{ i.mastertask.description || 'No description, Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, assumenda.'}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{i.peserta}</TableCell>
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
                                    <TableCell>
                                        <Chip size='sm'>
                                            {i.status.message}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-row-reverse">
                                            <Button variant='light'>
                                                <Link to={'$id'} params={{id: i.id}}>View</Link>
                                            </Button>
                                            <Tooltip size='sm' content='On maintenance'>
                                                <IconButton
                                                    variant="light"
                                                    icon={<Download size={16} />}
                                                />
                                            </Tooltip>
                                            <Tooltip content="On maintenance" size='sm'>
                                                <IconButton
                                                    variant="light"
                                                    icon={<QrCode size={16} />}
                                                />

                                            </Tooltip>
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
