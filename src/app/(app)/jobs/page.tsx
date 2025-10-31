import { jobs } from '@/lib/data';
import { JobCard } from '@/components/student/job-card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Job Listings</h1>
        <p className="text-muted-foreground">
          Browse and find your next opportunity.
        </p>
      </div>
      <ScrollArea className="h-[calc(100vh-14rem)]">
        <div className="grid gap-6 pr-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
