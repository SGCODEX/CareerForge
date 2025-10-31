'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/hooks/use-role';
import { cn } from '@/lib/utils';
import type { Role } from '@/lib/types';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Sparkles,
  Mic,
  BookOpen,
  Bot,
  User,
  Building,
  PlusCircle,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import React from 'react';

type NavLink = {
  href: string;
  label: string;
  icon: React.ReactNode;
  hidden?: boolean;
  match?: (pathname: string) => boolean;
};

const navLinks: { [key in Role]: NavLink[] } = {
  student: [
    { href: '/', label: 'Dashboard', icon: <LayoutDashboard /> },
    { href: '/jobs', label: 'Jobs', icon: <Briefcase /> },
    { 
      href: '/interviews', 
      label: 'Interviews', 
      icon: <FileText />,
      match: (pathname) => pathname.startsWith('/interviews'),
    },
    { href: '/resume-analyzer', label: 'Resume Analyzer', icon: <Sparkles /> },
    { href: '/mock-interviews', label: 'Mock Interviews', icon: <Mic /> },
    { href: '/courses', label: 'Courses', icon: <BookOpen /> },
    { href: '/job-ai-agent', label: 'Job AI Agent', icon: <Bot /> },
    { href: '/edit-profile', label: 'Edit Profile', icon: <User />, hidden: true },
  ],
  faculty: [
    { href: '/', label: 'Dashboard', icon: <Building /> },
  ],
  recruiter: [
    { href: '/', label: 'Dashboard', icon: <LayoutDashboard /> },
    { href: '/post-job', label: 'Post Job', icon: <PlusCircle /> },
  ],
};

export function MainNav() {
  const { role } = useRole();
  const pathname = usePathname();

  const links = navLinks[role];

  return (
    <SidebarMenu>
      {links.filter(link => !link.hidden).map(({ href, label, icon, match }) => (
        <SidebarMenuItem key={href}>
          <SidebarMenuButton
            asChild
            isActive={match ? match(pathname) : pathname === href}
            tooltip={{
              children: label,
            }}
          >
            <Link href={href}>
              {icon}
              <span>{label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
