import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { scheduleService } from '../../../service/masterbook/schdule.service'
import { Button, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/react'
import { formatFullDate } from '../../../lib/dayFormat'

export const Route = createFileRoute('/_protected/workmaster/close')({
  component: RouteComponent,
})

function RouteComponent() {



    const query = useQuery({
        queryKey: ['close-schedules'],
        queryFn: async () => {
            return await scheduleService.getCloseList()
        }
    })

    if (query.isLoading) return null

    const data = query?.data.data

    return (
        <div className="space-y-6">
            <div className="px-6">
                <div className="text-2xl text-secondary font-bold">Closed Task</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. At, vero.
            </div>

            <div className="px-6">
                <Table>
                    <TableHeader>
                        <TableColumn>No</TableColumn>
                        <TableColumn>Schedule Date</TableColumn>
                        <TableColumn>Closed At</TableColumn>
                        <TableColumn>Total Peserta</TableColumn>
                        <TableColumn>Rate Nilai</TableColumn>
                        <TableColumn>Judul</TableColumn>
                        <TableColumn>Semester</TableColumn>
                        <TableColumn>Kelas</TableColumn>
                        <TableColumn align='end'>Aksi</TableColumn>
                    </TableHeader>
                    <TableBody>
                        {
                            data?.results.map((i, index) => {
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{index+1}</TableCell>
                                        <TableCell>{formatFullDate(i.schedule_date)}</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>{i.peserta}</TableCell>
                                        <TableCell>0</TableCell>
                                        <TableCell>
                                            <div className="">
                                                <div className="">{i.mastertask.mapel}</div>
                                                <div className="text-xs text-gray-500">{i.mastertask.description || 'No description.'}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {i.mastertask.semester}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-2 items-center">
                                                {
                                                    i.mastertask.subkelas.map(kls => {
                                                        return (
                                                            <Chip color='primary' variant='shadow' size='sm' key={kls.id}>{kls.display_kelas}</Chip>
                                                        )
                                                    })
                                                }
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Button size='sm' variant='light'>
                                                <Link to={'/workmaster/schedule/$id'} params={{id: i.id}}>View</Link>
                                            </Button>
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
