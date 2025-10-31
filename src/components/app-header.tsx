'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { RoleSwitcher } from './role-switcher';

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}
