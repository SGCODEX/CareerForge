'use client';

import Link from 'next/link';
import { Compass } from 'lucide-react';
import { MainNav } from './main-nav';
import { RoleSwitcher } from './role-switcher';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Compass className="h-6 w-6 text-primary" />
          <span className="font-bold hidden sm:inline-block">CareerCompass</span>
        </Link>
        <MainNav />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}
