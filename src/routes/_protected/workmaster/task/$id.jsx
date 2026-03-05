import { createFileRoute, Link, useNavigate, useParams } from '@tanstack/react-router'
import { taskService } from '../../../../service/masterbook/task.service';
import { useQuery } from '@tanstack/react-query';

import SoalList from './-components/SoalList';
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardFooter, CardHeader } from '@heroui/react';

import TaskActions from './-components/TaskActions';
import CreateScheduleModal from './-components/task/CreateScheduleModal';

export const Route = createFileRoute('/_protected/workmaster/task/$id')({
    component: RouteComponent,
})

function RouteComponent() {
    const { id } = useParams({from: '/_protected/workmaster/task/$id'});
    const navigate = useNavigate()
    const query = useQuery({
        queryKey: ["task", id],
        queryFn: async () => {
            return await taskService.detail(id);
        },
    });

    const querySoal = useQuery({
        queryKey: ["task-soals", id],
        queryFn: async () => {
            return await taskService.soal(id);
        },
    });

    if (query.isLoading) {
        return <div>Loading...</div>
    }

    const data = query.data.data;
    const soals = querySoal.data?.data?.results || [];

    return (
        <div className="flex flex-col gap-6">
            <div className="px-6">
                <Breadcrumbs size='lg'>
                    <BreadcrumbItem href='#'>
                        Dashboard
                    </BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate({to: '/workmaster/task'})}>
                        Task
                    </BreadcrumbItem>
                    <BreadcrumbItem href='#'>
                        { data.mapel }
                    </BreadcrumbItem>
                </Breadcrumbs>
            </div>
            <div className="px-6 flex gap-8 items-baseline">
                <Card className='w-100'>
                    <CardHeader className='bg-stripe-gradient-primary text-white'>
                        <div className="w-full">
                            <div className="text-3xl font-semibold">{data.mapel}</div>
                            <div className="flex justify-between text-sm">
                                <div className="">Kelas {data.kelas.display_kelas}</div>
                                <div className="">Semester {data.semester}</div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardBody>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis officiis maiores, aperiam eius accusamus nam reiciendis tempora facilis dolor nostrum.
                    </CardBody>
                    <CardFooter className='justify-end gap-2'>
                        {/* <Button variant='shadow' color='secondary'>
                            Submit Schedule
                        </Button> */}
                        <CreateScheduleModal task={data} disableTrigger={soals.length===0} />
                        <TaskActions task={data} />
                    </CardFooter>
                </Card>

                <div className="flex-1">
                    <SoalList soals={soals} />
                </div>

                <div className="w-90"></div>
            
                
            </div>

        </div>


    )
}
