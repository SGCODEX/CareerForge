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
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Loader2, Sparkles, Wand2, Star, ThumbsUp, Lightbulb } from 'lucide-react';
import { analyzeResume, ResumeAnalysisOutput } from '@/ai/flows/resume-analyzer-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  resumeText: z.string().min(100, 'Resume text must be at least 100 characters long.'),
});

export default function ResumeAnalyzerPage() {
  const [analysis, setAnalysis] = useState<ResumeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeResume(values);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Failed to analyze resume. Please try again.');
    }
    setIsLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center">
            <Sparkles className="h-8 w-8 mr-2 text-primary" />
            AI Resume Analyzer
        </h1>
        <p className="text-muted-foreground mt-2">
            Get instant feedback on your resume to land your dream job.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Paste Your Resume</CardTitle>
          <CardDescription>
            Copy and paste the text from your resume into the box below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="resumeText"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your resume text here..."
                        className="resize-y min-h-[250px] font-mono text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze My Resume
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
                <CardTitle>Analysis Complete!</CardTitle>
                <CardDescription>Here's the feedback on your resume.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold flex items-center"><Star className="h-5 w-5 mr-2 text-yellow-500" /> Overall Rating</h3>
                        <span className="font-bold text-lg">{analysis.rating}/10</span>
                    </div>
                    <Progress value={analysis.rating * 10} className="h-2" />
                </div>
                <div className="space-y-4">
                    <Alert>
                        <ThumbsUp className="h-4 w-4" />
                        <AlertTitle>What You're Doing Well</AlertTitle>
                        <AlertDescription className="whitespace-pre-wrap">{analysis.strengths}</AlertDescription>
                    </Alert>
                     <Alert>
                        <Lightbulb className="h-4 w-4" />
                        <AlertTitle>Suggestions for Improvement</AlertTitle>
                        <AlertDescription className="whitespace-pre-wrap">{analysis.suggestions}</AlertDescription>
                    </Alert>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
