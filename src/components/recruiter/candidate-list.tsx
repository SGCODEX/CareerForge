'use client';

import { useState, useMemo } from 'react';
import type { Student } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Input } from '../ui/input';
import { ProfileCard } from '../student/profile-card';

export default function CandidateList({ students }: { students: Student[] }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = useMemo(() => {
    if (!searchQuery) {
      return students;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return students.filter(student =>
      student.skills.some(skill => skill.toLowerCase().includes(lowercasedQuery))
    );
  }, [students, searchQuery]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Candidate Search</CardTitle>
        <CardDescription>
          Find qualified students by searching for specific skills.
        </CardDescription>
        <div className="pt-4">
            <Input
            placeholder="Search by skill (e.g., React, Python)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
            />
        </div>
      </CardHeader>
      <CardContent>
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <ProfileCard key={student.id} student={student} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-48 bg-muted/50 rounded-lg">
            <p className="text-muted-foreground">No candidates found for "{searchQuery}".</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
