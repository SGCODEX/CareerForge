'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function JobAiAgentPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
            <Bot className="h-8 w-8 mr-2 text-primary" />
            Job AI Agent
        </h1>
        <p className="text-muted-foreground mt-2">
            Your personal AI assistant for finding the perfect job.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center p-12 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">
                    Our AI agent is getting ready to help you with your job search. Please check back later!
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
