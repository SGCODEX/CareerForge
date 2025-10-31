import Image from 'next/image';
import type { Student } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Star, Edit, Building, Briefcase } from 'lucide-react';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import Link from 'next/link';

export function ProfileCard({ student }: { student: Student }) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Image
          src={student.avatarUrl}
          alt={student.name}
          width={80}
          height={80}
          className="rounded-full mb-2"
          data-ai-hint="person portrait"
        />
        <CardTitle>{student.name}</CardTitle>
        <CardDescription>{student.email}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center text-sm">
            <span className="flex items-center text-muted-foreground">
                <Briefcase className="h-4 w-4 mr-2" />
                Career Goal
            </span>
            <span className="font-medium">{student.careerGoal}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
            <span className="flex items-center text-muted-foreground">
                <Building className="h-4 w-4 mr-2" />
                College
            </span>
            <span className="font-medium">{student.college}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
            <span className="flex items-center text-muted-foreground">
                <GraduationCap className="h-4 w-4 mr-2" />
                Department
            </span>
            <span className="font-medium">{student.department}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
            <span className="flex items-center text-muted-foreground">
                <Star className="h-4 w-4 mr-2" />
                CGPA
            </span>
            <span className="font-medium">{student.cgpa.toFixed(2)}</span>
        </div>
        <Separator />
        <div className="space-y-2">
            <h4 className="text-sm font-medium">Skills</h4>
            <div className="flex flex-wrap gap-2">
            {student.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                {skill}
                </Badge>
            ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button asChild variant="outline">
          <Link href="/edit-profile">
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
