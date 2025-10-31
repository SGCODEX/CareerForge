'use client';

import React, { useState, useMemo } from 'react';
import type { Student } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ArrowUpDown } from 'lucide-react';

type SortKey = keyof Student | '';
type SortDirection = 'asc' | 'desc';

export default function StudentTable({ students }: { students: Student[] }) {
    const [sortKey, setSortKey] = useState<SortKey>('name');
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

    const sortedStudents = useMemo(() => {
        if (!sortKey) return students;

        return [...students].sort((a, b) => {
            const aValue = a[sortKey as keyof Student];
            const bValue = b[sortKey as keyof Student];

            if(aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
            if(aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }, [students, sortKey, sortDirection]);

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    }

    const SortableHeader = ({ sortKey: key, children }: { sortKey: SortKey, children: React.ReactNode }) => (
        <TableHead>
            <Button variant="ghost" onClick={() => handleSort(key)}>
                {children}
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        </TableHead>
    );

  return (
    <Card>
        <CardHeader>
            <CardTitle>Student Monitoring</CardTitle>
            <CardDescription>View and track the progress of all students.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="rounded-md border">
                <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Student</TableHead>
                        <SortableHeader sortKey="department">Department</SortableHeader>
                        <SortableHeader sortKey="cgpa">CGPA</SortableHeader>
                        <TableHead>Skills</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedStudents.map((student) => (
                    <TableRow key={student.id}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Image
                                src={student.avatarUrl}
                                alt={student.name}
                                width={40}
                                height={40}
                                className="rounded-full"
                                data-ai-hint="person portrait"
                                />
                                <div>
                                    <div className="font-medium">{student.name}</div>
                                    <div className="text-sm text-muted-foreground">{student.email}</div>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>{student.department}</TableCell>
                        <TableCell>{student.cgpa.toFixed(2)}</TableCell>
                        <TableCell>
                            <div className="flex flex-wrap gap-1 max-w-xs">
                                {student.skills.slice(0, 3).map((skill) => (
                                <Badge key={skill} variant="secondary">
                                    {skill}
                                </Badge>
                                ))}
                                {student.skills.length > 3 && <Badge variant="outline">+{student.skills.length - 3}</Badge>}
                            </div>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
      </CardContent>
    </Card>
  );
}
