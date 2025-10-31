'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function CoursesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
            <BookOpen className="h-8 w-8 mr-2 text-primary" />
            Recommended Courses
        </h1>
        <p className="text-muted-foreground mt-2">
            Curated courses to help you gain the skills you need.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center p-12 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">
                    We're busy curating the best courses for you. Please check back later!
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
