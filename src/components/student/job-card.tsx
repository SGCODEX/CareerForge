import type { Job } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <CardDescription className="flex items-center pt-1">
                    <Briefcase className="h-4 w-4 mr-2" /> {job.company}
                </CardDescription>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                {job.location}
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{job.description}</p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium mr-2">Skills:</span>
            {job.requiredSkills.map((skill) => (
                <Badge key={skill} variant="secondary">
                {skill}
                </Badge>
            ))}
        </div>
        <Button className="bg-primary hover:bg-primary/90">Apply Now</Button>
      </CardFooter>
    </Card>
  );
}
