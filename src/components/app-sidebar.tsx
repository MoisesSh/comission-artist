'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, KeyRound, Home, Settings, ChevronDown, Power } from 'lucide-react';
import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from './ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

export function AppSidebar() {
  const pathname = usePathname();
  const [isUserManagementOpen, setIsUserManagementOpen] = React.useState(true);

  return (
    <Sidebar className="border-r-0">
      <SidebarContent className="bg-white/80 backdrop-blur-sm">
        <SidebarGroup>
          <div className="px-4 py-6">
            <h2 className="text-2xl font-serif font-bold text-purple-600">Mi Cuenta</h2>
            <p className="text-sm text-gray-600 mt-1">Panel de control</p>
          </div>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
            Principal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/dashboard'}
                  className="data-[active=true]:bg-purple-100 data-[active=true]:text-purple-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  <Link href="/dashboard">
                    <Home className="w-5 h-5" />
                    <span className="font-medium">Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
            Configuración
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible
                open={isUserManagementOpen}
                onOpenChange={setIsUserManagementOpen}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton className="hover:bg-purple-50 hover:text-purple-600">
                      <Settings className="w-5 h-5" />
                      <span className="font-medium">Gestión de Usuario</span>
                      <ChevronDown className="ml-auto w-4 h-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          asChild
                          isActive={pathname === '/dashboard/user/update-profile'}
                          className="data-[active=true]:bg-purple-100 data-[active=true]:text-purple-700 hover:bg-purple-50 hover:text-purple-600"
                        >
                          <Link href="/dashboard/user/update-profile">
                            <User className="w-4 h-4" />
                            <span>Actualizar Perfil</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          asChild
                          isActive={pathname === '/dashboard/user/recovery-password'}
                          className="data-[active=true]:bg-purple-100 data-[active=true]:text-purple-700 hover:bg-purple-50 hover:text-purple-600"
                        >
                          <Link href="/dashboard/user/recovery-password">
                            <KeyRound className="w-4 h-4" />
                            <span>Cambiar Contraseña</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
