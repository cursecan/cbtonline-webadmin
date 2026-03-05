import { Tab, Tabs } from '@heroui/react'
import { createFileRoute, Outlet, useLocation, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/workmaster')({
  component: RouteComponent,
})

function RouteComponent() {
    const navigate = useNavigate()
    const path = useLocation()

    return (
        <div className="">
            {
                ['/workmaster/task', '/workmaster/schedule', '/workmaster/close'].includes(path.pathname) && (
                    <div className="flex justify-center">
                        <Tabs size='lg' selectedKey={path.pathname.split('/',3).join('/')}>
                            <Tab title="Draft Task" key={'/workmaster/task'} onClick={() => navigate({to: '/workmaster/task'})} />
                            <Tab title="Schedule" key={'/workmaster/schedule'} onClick={() => navigate({to: '/workmaster/schedule'})} />
                            <Tab title="Closed" key={'/workmaster/close'} onClick={() => navigate({to: '/workmaster/close'})} />
                        </Tabs>
                    </div>
                )
            }
            <Outlet />
        </div>
    )
}
