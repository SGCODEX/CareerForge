'use client';

import { useState } from 'react';
import { interviewExperiences } from '@/lib/data';
import { InterviewCard } from '@/components/student/interview-card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function InterviewsPage() {
  const [filter, setFilter] = useState('');

  const filteredExperiences = interviewExperiences.filter((exp) =>
    exp.company.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">
          Interview Experiences
        </h1>
        <p className="text-muted-foreground">
          Learn from the experiences of others.
        </p>
      </div>
      <Input
        placeholder="Filter by company..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="max-w-sm"
      />
      <ScrollArea className="h-[calc(100vh-16rem)]">
        <div className="grid gap-6 pr-4">
          {filteredExperiences.length > 0 ? (
            filteredExperiences.map((exp) => (
              <InterviewCard key={exp.id} experience={exp} />
            ))
          ) : (
            <p className="text-muted-foreground">No experiences found for "{filter}".</p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
