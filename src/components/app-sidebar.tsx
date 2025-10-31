'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { MainNav } from './main-nav';
import { Separator } from './ui/separator';

export default function AppSidebar() {
  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg">CareerForge</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <MainNav />
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <div className="p-2 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} CareerForge
        </div>
      </SidebarFooter>
    </>
  );
}
