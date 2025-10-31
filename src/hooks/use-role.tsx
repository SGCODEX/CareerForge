'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { Role, Student } from '@/lib/types';
import { students } from '@/lib/data';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  currentStudent: Student;
  allStudents: Student[];
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('student');
  
  // For simplicity, we'll always use the first student as the "logged-in" student
  const currentStudent = students[0];
  const allStudents = students;

  const value = useMemo(() => ({
    role,
    setRole,
    currentStudent,
    allStudents,
  }), [role, currentStudent, allStudents]);

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
