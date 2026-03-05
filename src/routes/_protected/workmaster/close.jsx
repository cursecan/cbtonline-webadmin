import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { scheduleService } from '../../../service/masterbook/schdule.service'
import { Button, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/react'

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
        <div className="">
            <div className="px-6">
                <div className="text-2xl text-secondary font-bold">Closed Task</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. At, vero.
            </div>

            <div className="px-6">
                <Table>
                    <TableHeader>
                        <TableColumn>No</TableColumn>
                        <TableColumn>Jadwal</TableColumn>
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
                                        <TableCell>{i.start_date}</TableCell>
                                        <TableCell>
                                            <div className="">
                                                <div className="">{i.mastertask.mapel}</div>
                                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam dicta, minima, ducimus aspernatur adipisci amet incidunt iure pariatur dolorum vel eum ipsam voluptatem, architecto deserunt quae. Expedita quidem facilis ea.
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
