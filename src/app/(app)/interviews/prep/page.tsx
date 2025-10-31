'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Loader2, Sparkles, ArrowLeft, Lightbulb, CheckCircle2 } from 'lucide-react';
import { getInterviewRoadmap, InterviewRoadmapOutput } from '@/ai/flows/interview-roadmap-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const formSchema = z.object({
  role: z.string().min(1, 'Role title is required.'),
  company: z.string().min(1, 'Company name is required.'),
  days: z.coerce.number().min(1, 'Please enter at least 1 day.'),
});

export default function InterviewPrepPage() {
  const [analysis, setAnalysis] = useState<InterviewRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: '',
      company: '',
      days: 7,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await getInterviewRoadmap(values);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Failed to generate roadmap. Please try again.');
    }
    setIsLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Button asChild variant="outline" className="mb-4">
        <Link href="/interviews">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Interviews
        </Link>
      </Button>
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
            <Sparkles className="h-8 w-8 mr-2 text-primary" />
            AI Interview Prep
        </h1>
        <p className="text-muted-foreground mt-2">
            Enter your interview details to get a custom preparation roadmap.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Get Your Prep Plan</CardTitle>
          <CardDescription>
            Provide the details for the role you're interviewing for.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Role Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Software Engineer" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Google" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
               <FormField
                  control={form.control}
                  name="days"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Days to Prepare</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 7" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                  )}
                />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Roadmap...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Prep Roadmap
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {analysis && (
        <Card>
            <CardHeader>
                <CardTitle>Your Personalized Interview Roadmap</CardTitle>
                <CardDescription>Based on your input, here is a suggested plan to prepare for your interview.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Focus Areas</AlertTitle>
                    <AlertDescription className="whitespace-pre-wrap">{analysis.focusAreas}</AlertDescription>
                </Alert>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Preparation Roadmap</h3>
                  {analysis.roadmap.map((step, index) => (
                      <Card key={index} className="bg-muted/50">
                          <CardHeader>
                              <CardTitle className="text-lg flex items-center">
                                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground font-bold text-xs mr-3">
                                      {index + 1}
                                  </div>
                                  {step.stepTitle}
                              </CardTitle>
                          </CardHeader>
                          <CardContent>
                              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{step.description}</p>
                          </CardContent>
                      </Card>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Potential Questions</h3>
                   <Alert variant="default">
                        <CheckCircle2 className="h-4 w-4" />
                        <AlertTitle>Practice These Questions</AlertTitle>
                        <AlertDescription className="whitespace-pre-wrap">{analysis.potentialQuestions}</AlertDescription>
                    </Alert>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
