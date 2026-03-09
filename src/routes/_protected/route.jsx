import { createFileRoute, Link, Outlet, redirect, useNavigate } from '@tanstack/react-router'
import SideNavbar from '../../components/SideNavbar';
import { Avatar, Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Link as HeroLink, Navbar, NavbarBrand, NavbarContent, NavbarItem } from '@heroui/react';
import { ChevronDown, LogOutIcon, Rocket } from 'lucide-react';
import IconButton from '../../components/form/IconButton';
import { useAuth } from '../../auth/AuthProvider';

export const Route = createFileRoute('/_protected')({
    component: RouteComponent,
    beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
        
        throw redirect({
          to: "/login",
        });
      }
    },
    
})

function RouteComponent() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  


  return (
    <div>
        <Navbar>
          <NavbarBrand>
            <Rocket />
            <div className="ml-3 text-xl font-bold text-inherit">CBT</div>
          </NavbarBrand>
          <NavbarContent>
            <NavbarItem>
                <Link to={'/workmaster/task'}>Task & Schedule</Link>
            </NavbarItem>
            {
              user.user.role === 1 && (
              <Dropdown>
                <DropdownTrigger>
                  <Button size='lg' className='bg-transparent data-hover:true:bg-transparent' disableRipple variant='light' endContent={<ChevronDown size={16} />}>Master Data</Button>
                </DropdownTrigger>
                <DropdownMenu>
                  <DropdownItem onPress={() => navigate({to: '/master/kelas/'})} key={'kelas'} description="Master kelas & subkelas">
                    Kelas
                  </DropdownItem>
                  <DropdownItem onPress={() => navigate({to: '/master/pengajar/'})} key={'guru'} description="Daftar pengajar">
                    Pengajar
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>

              )
            }
          </NavbarContent>
          <NavbarContent justify="end">
          <NavbarItem className="hidden lg:flex">
            <div className="flex gap-2 items-center">
              <Avatar>
              </Avatar>
              <div className=" capitalize">
                {user?.user.display_name}
                <div className="lowercase text-sm">
                  @{user?.user.username}
                </div>
              </div>
            </div>
          </NavbarItem>
          <NavbarItem>
            <IconButton onPress={logout} color={'danger'} variant={'flat'} icon={<LogOutIcon size={20} />} />
          </NavbarItem>
        </NavbarContent>
        </Navbar>

        <Outlet />
    </div>
  )
}
