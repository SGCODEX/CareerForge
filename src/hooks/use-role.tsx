'use client';

import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import type { Role, Student } from '@/lib/types';
import { students as initialStudents } from '@/lib/data';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  currentStudent: Student;
  allStudents: Student[];
  updateStudent: (student: Student) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('student');
  const [students, setStudents] = useState<Student[]>(initialStudents);
  
  // For simplicity, we'll always use the first student as the "logged-in" student
  const currentStudent = students[0];
  const allStudents = students;

  const updateStudent = useCallback((updatedStudent: Student) => {
    setStudents(prevStudents => 
        prevStudents.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );
  }, []);

  const value = useMemo(() => ({
    role,
    setRole,
    currentStudent,
    allStudents,
    updateStudent
  }), [role, currentStudent, allStudents, updateStudent]);

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
