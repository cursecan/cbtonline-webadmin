import { createFileRoute, Link } from '@tanstack/react-router'
import { taskService } from '../../../../service/masterbook/task.service';
import { useQuery } from '@tanstack/react-query';
import { Avatar, Button, Card, CardBody, CardFooter, CardHeader, Chip, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs} from '@heroui/react';
import CreateTaskModal from './-components/task/CreateTaskModal';

export const Route = createFileRoute('/_protected/workmaster/task/')({
    component: RouteComponent,
})

function RouteComponent() {
    const query = useQuery({
        queryKey: ["tasks"],
        queryFn: async () => {
            return await taskService.getTasks();
        },
    });

    if (query.isLoading) {
        return <div>Loading...</div>
    }

    const data = query.data.data


    return (
        <div className="">
           <div className="px-6">
                <div className="text-2xl font-bold text-secondary">Master Task</div>
                <div className="">Lorem ipsum dolor sit amet consectetur.</div>
           </div>
           <div className="px-6 space-y-6 mt-10">
                <div className="">
                    <CreateTaskModal />
                </div>
                <div className="">
                    <Table>
                        <TableHeader>
                            <TableColumn>No</TableColumn>
                            <TableColumn>Group</TableColumn>
                            <TableColumn>Judul</TableColumn>
                            <TableColumn>Jumlah Soal</TableColumn>
                            <TableColumn>Semester</TableColumn>
                            <TableColumn>Kelas</TableColumn>
                            <TableColumn>Aksi</TableColumn>
                        </TableHeader>
                        <TableBody>
                        {
                            data.results.map((i, index) => {
                                return (
                                <TableRow key={index}>
                                    <TableCell>{index+1}</TableCell>
                                    <TableCell>{i.kelas.display_kelas}</TableCell>
                                    <TableCell>
                                        <div className="">
                                            <div className="">{i.mapel}</div>
                                            <div className="text-gray-500 text-xs">
                                                {i.description || 'No description, Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, assumenda.'}
                                            </div>
                                            
                                        </div>
                                    </TableCell>
                                    <TableCell>{i.soal_count}</TableCell>
                                    <TableCell>{i.semester}</TableCell>
                                    <TableCell>
                                        <div className="">
                                            { 
                                                i.subkelas.map(kelas => {
                                                    return (
                                                        <Chip key={kelas.id} size='sm' color='primary' variant='shadow'>{kelas.display_kelas}</Chip>
                                                    )
                                                }
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Button>
                                            <Link to={'$id'} params={{id: i.id}}>View</Link>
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
        </div>
    )
}
