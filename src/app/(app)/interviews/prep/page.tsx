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
import { Loader2, Sparkles, Upload, ArrowLeft, Lightbulb, CheckCircle2 } from 'lucide-react';
import { getInterviewRoadmap, InterviewRoadmapOutput } from '@/ai/flows/interview-roadmap-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const formSchema = z.object({
  jobDescriptionDataUri: z.string().min(1, 'Please upload a Job Description file.'),
});

export default function InterviewPrepPage() {
  const [analysis, setAnalysis] = useState<InterviewRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescriptionDataUri: '',
    },
  });
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file.');
        setFileName(null);
        form.setValue('jobDescriptionDataUri', '');
        return;
      }
      
      setError(null);
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
          const dataUri = e.target?.result as string;
          form.setValue('jobDescriptionDataUri', dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await getInterviewRoadmap({ 
          jobDescriptionDataUri: values.jobDescriptionDataUri,
      });
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Failed to analyze job description. Please try again.');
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
            Upload a Job Description (JD) to get a custom preparation roadmap.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Get Your Prep Plan</CardTitle>
          <CardDescription>
            Upload the job description PDF for the role you're interviewing for.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                  control={form.control}
                  name="jobDescriptionDataUri"
                  render={() => (
                    <FormItem>
                        <FormLabel>Job Description File (PDF)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                              <Input id="jd-file" type="file" onChange={handleFileChange} accept=".pdf" className="hidden" />
                              <Button type="button" variant="outline" onClick={() => document.getElementById('jd-file')?.click()}>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Choose PDF
                              </Button>
                              {fileName && <span className="text-sm text-muted-foreground">{fileName}</span>}
                          </div>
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
                <CardDescription>Based on the job description, here is a suggested plan to prepare for your interview.</CardDescription>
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
