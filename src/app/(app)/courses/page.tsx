'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Loader2, Wand2, ArrowRight } from 'lucide-react';
import { useRole } from '@/hooks/use-role';
import {
  getCourseRecommendations,
  Course,
} from '@/ai/flows/course-recommendation-flow';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import CourseRoadmap from '@/components/student/course-roadmap';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function CoursesPage() {
  const { currentStudent } = useRole();
  const [recommendations, setRecommendations] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getCourseRecommendations({
          skills: currentStudent.skills,
        });
        setRecommendations(result.courses);
      } catch (e) {
        console.error(e);
        setError('Failed to get course recommendations. Please try again.');
      }
      setIsLoading(false);
    };

    if (currentStudent.skills.length > 0) {
      fetchRecommendations();
    }
  }, [currentStudent.skills]);

  const handleViewRoadmap = (course: Course) => {
    setSelectedCourse(course);
    setIsDialogOpen(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
          <BookOpen className="h-8 w-8 mr-2 text-primary" />
          Recommended Courses
        </h1>
        <p className="text-muted-foreground mt-2">
          AI-curated courses to help you gain the skills you need.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Personalized Learning Path</CardTitle>
          <CardDescription>
            Based on your profile, here are some courses we think you'll find
            valuable.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-muted/50 rounded-lg">
              <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">
                Generating personalized recommendations...
              </p>
            </div>
          )}
          {!isLoading && !error && recommendations.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.map((course) => (
                <Card key={course.title}>
                  <CardHeader>
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                        <p className="text-sm font-medium text-muted-foreground">Helps with skills:</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {course.forSkills.map(skill => (
                                <div key={skill} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{skill}</div>
                            ))}
                        </div>
                    </div>
                    <Button
                      onClick={() => handleViewRoadmap(course)}
                      variant="outline"
                    >
                      View Roadmap <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          {!isLoading && error && (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-destructive/10 rounded-lg">
              <p className="text-destructive">{error}</p>
            </div>
          )}
          {!isLoading && !error && recommendations.length === 0 && (
             <div className="flex flex-col items-center justify-center text-center p-12 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">
                    No recommendations to show right now. Make sure your profile skills are up-to-date!
                </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle className="text-2xl">{selectedCourse?.title}</DialogTitle>
                <DialogDescription>
                    Here's a suggested learning roadmap and resources to get you started.
                </DialogDescription>
            </DialogHeader>
            <div className="py-4">
                {selectedCourse && <CourseRoadmap courseTitle={selectedCourse.title} />}
            </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
