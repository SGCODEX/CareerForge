'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mic } from "lucide-react";

export default function MockInterviewsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
            <Mic className="h-8 w-8 mr-2 text-primary" />
            AI Mock Interviews
        </h1>
        <p className="text-muted-foreground mt-2">
            Practice your interview skills with an AI-powered interviewer.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center p-12 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">
                    We're building an interactive mock interview experience. Please check back later!
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
