'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRole } from '@/hooks/use-role';
import type { Role } from '@/lib/types';
import { GraduationCap, Users, Briefcase } from 'lucide-react';
import React from 'react';

const roleDetails: { [key in Role]: { label: string, icon: React.ReactNode } } = {
  student: { label: 'Student', icon: <GraduationCap className="h-4 w-4 mr-2" /> },
  faculty: { label: 'Faculty', icon: <Users className="h-4 w-4 mr-2" /> },
  recruiter: { label: 'Recruiter', icon: <Briefcase className="h-4 w-4 mr-2" /> },
};

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <Select value={role} onValueChange={(value: Role) => setRole(value)}>
      <SelectTrigger className="w-[150px]">
        <div className="flex items-center">
            {roleDetails[role].icon}
            <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        {Object.keys(roleDetails).map((roleKey) => (
          <SelectItem key={roleKey} value={roleKey}>
            <div className="flex items-center">
                {roleDetails[roleKey as Role].icon}
                {roleDetails[roleKey as Role].label}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
