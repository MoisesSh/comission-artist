import { AppSidebar } from '@/src/components/app-sidebar';
import { SignOut } from '@/src/components/LogoutButton';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/src/components/ui/sidebar';
import { Power } from 'lucide-react';
import { SessionProvider } from 'next-auth/react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-linear-to-br from-purple-50 via-purple-50/50 to-white">
          <AppSidebar />
          <SidebarInset className="bg-transparent">
            <header className="flex h-16 items-center gap-4 border-b border-purple-100/50 bg-white/50 backdrop-blur-sm px-6">
              <SidebarTrigger className="text-purple-600 hover:bg-purple-50" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h1 className="text-lg font-serif font-bold text-purple-600">
                    Gestión de Usuario{' '}
                  </h1>

                  <SignOut />
                </div>
              </div>
            </header>
            <main className="flex-1 p-6">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </SessionProvider>
  );
}
