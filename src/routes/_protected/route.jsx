import { createFileRoute, Link, Outlet, redirect } from '@tanstack/react-router'
import { tokenStore } from '../../store/tokenStore';
import { refreshApi } from '../../lib/refresh';
import SideNavbar from '../../components/SideNavbar';
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Link as HeroLink, Navbar, NavbarBrand, NavbarContent, NavbarItem } from '@heroui/react';
import { ChevronDown, Rocket } from 'lucide-react';

export const Route = createFileRoute('/_protected')({
    component: RouteComponent,
    before: async () => {
        let token = tokenStore.getAccessToken();
        if (!token) {
            const ok = await refreshApi();
            if (!ok) {
                throw redirect({
                    to: "/login",
                });
            }
        }
    }
})

function RouteComponent() {
  return (
    <div>
        <Navbar>
          <NavbarBrand>
            <Rocket />
            <div className="ml-3 text-xl font-bold text-inherit">CBT</div>
          </NavbarBrand>
          <NavbarContent>
            <NavbarItem>
              {/* <HeroLink href='#'> */}
                <Link to={'/workmaster/task'}>Task & Schedule</Link>
              {/* </HeroLink> */}
            </NavbarItem>
            <Dropdown>
              <DropdownTrigger>
                <Button className='bg-transparent data-hover:true:bg-transparent' disableRipple variant='light' endContent={<ChevronDown size={16} />}>Master Data</Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownItem key={'kelas'} description="Master kelas & subkelas">
                  Kelas
                </DropdownItem>
                <DropdownItem key={'guru'} description="Daftar pengajar">
                  Pengajar
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
            {/* <NavbarItem>
              <HeroLink href='#'>
                <Link to={'/masterbook/task'}>Master Data</Link>
              </HeroLink>
            </NavbarItem> */}
          </NavbarContent>
        </Navbar>

        <Outlet />
    </div>
  )
}
