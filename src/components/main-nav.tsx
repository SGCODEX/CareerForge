'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/hooks/use-role';
import { cn } from '@/lib/utils';
import type { Role } from '@/lib/types';

const navLinks: { [key in Role]: { href: string; label: string; hidden?: boolean }[] } = {
  student: [
    { href: '/', label: 'Dashboard' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/interviews', label: 'Interviews' },
    { href: '/resume-analyzer', label: 'Resume Analyzer' },
    { href: '/mock-interviews', label: 'Mock Interviews' },
    { href: '/courses', label: 'Courses' },
    { href: '/job-ai-agent', label: 'Job AI Agent' },
    { href: '/edit-profile', label: 'Edit Profile', hidden: true },
  ],
  faculty: [{ href: '/', label: 'Dashboard' }],
  recruiter: [
    { href: '/', label: 'Dashboard' },
    { href: '/post-job', label: 'Post Job' },
  ],
};

export function MainNav() {
  const { role } = useRole();
  const pathname = usePathname();

  const links = navLinks[role];

  return (
    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
      {links.filter(link => !link.hidden).map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'transition-colors hover:text-foreground/80',
            pathname === href ? 'text-foreground' : 'text-foreground/60'
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
