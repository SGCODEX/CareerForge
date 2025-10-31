'use client';

import { RoleProvider } from '@/hooks/use-role';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/app-sidebar';
import AppHeader from '@/components/app-header';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isInterviewPrepPage = pathname === '/interviews/prep';

  return (
    <RoleProvider>
      <SidebarProvider>
        {!isInterviewPrepPage && (
          <Sidebar>
            <AppSidebar />
          </Sidebar>
        )}
        <SidebarInset>
          <div className="min-h-screen flex flex-col">
            <AppHeader />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </RoleProvider>
  );
}
