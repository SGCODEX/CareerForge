import type { InterviewExperience } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Quote, User, Briefcase } from 'lucide-react';
import { Separator } from '../ui/separator';

export function InterviewCard({
  experience,
}: {
  experience: InterviewExperience;
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-xl">{experience.company}</CardTitle>
        <CardDescription className="flex items-center pt-1">
          <Briefcase className="h-4 w-4 mr-2" /> {experience.role}
        </CardDescription>
        <div className="flex items-center text-sm text-muted-foreground pt-2">
            <User className="h-4 w-4 mr-2" /> Shared by {experience.studentName}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <h3 className="font-semibold mb-2">Experience</h3>
            <p className="text-sm text-muted-foreground">{experience.experience}</p>
        </div>
        <Separator />
        <div>
            <h3 className="font-semibold mb-2">Questions Asked</h3>
            <ul className="space-y-2">
            {experience.questions.map((q, index) => (
                <li key={index} className="flex items-start text-sm text-muted-foreground">
                    <Quote className="h-4 w-4 mr-2 mt-1 flex-shrink-0" />
                    <span>{q}</span>
                </li>
            ))}
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
