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
    const {data:dataTask, isLoading: loadingTask} = useQuery({
        queryKey: ["task", id],
        queryFn: async () => {
            return await taskService.detail(id);
        },
        select: (data) => data?.data
    });

    const {data: soals, isLoading: loadingSoal} = useQuery({
        queryKey: ["task-soals", id],
        queryFn: async () => {
            return await taskService.soal(id);
        },
        select: (data) => data?.data
    });


    const loading = loadingTask || loadingSoal

    if (loading) {
        return null
    }

    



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
                        { dataTask.mapel }
                    </BreadcrumbItem>
                </Breadcrumbs>
            </div>
            <div className="px-6 flex gap-8 items-baseline">
                <Card className='w-100'>
                    <CardHeader className='bg-stripe-gradient-primary text-white'>
                        <div className="w-full">
                            <div className="text-3xl font-semibold">{dataTask.mapel}</div>
                            <div className="flex justify-between text-sm">
                                <div className="">Kelas {dataTask.kelas.display_kelas}</div>
                                <div className="">Semester {dataTask.semester}</div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardBody>
                        {dataTask.description || 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, sunt!'}
                    </CardBody>
                    <CardFooter className='justify-end gap-2'>
                        <CreateScheduleModal task={dataTask} disableTrigger={soals?.results.length===0} />
                        <TaskActions task={dataTask} />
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
