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
import { Loader2, Sparkles, Wand2, Star, ThumbsUp, Lightbulb, Upload } from 'lucide-react';
import { analyzeResume, ResumeAnalysisOutput } from '@/ai/flows/resume-analyzer-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRole } from '@/hooks/use-role';

const formSchema = z.object({
  resumeText: z.string().min(1, 'Resume content is required.'),
  resumeDataUri: z.string().optional(),
});

export default function ResumeAnalyzerPage() {
  const [analysis, setAnalysis] = useState<ResumeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const { currentStudent } = useRole();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: '',
      resumeDataUri: '',
    },
  });
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUri = e.target?.result as string;
            form.setValue('resumeDataUri', dataUri);
            
            if (file.type.startsWith('text/')) {
                const text = atob(dataUri.split(',')[1]);
                form.setValue('resumeText', text);
            } else if (file.type === 'application/pdf') {
                // For PDF, we just need the data URI for the backend.
                // We'll put a placeholder in the text area.
                form.setValue('resumeText', `PDF file selected: ${file.name}. Content will be analyzed.`);
            } else {
                 setError('Please upload a plain text (.txt) or PDF file.');
                 setFileName(null);
            }
        };
        reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    let dataUri = values.resumeDataUri;

    // If there's no data URI (e.g., text was pasted), create one.
    if (!dataUri && values.resumeText) {
        dataUri = `data:text/plain;base64,${btoa(values.resumeText)}`;
    }

    if (!dataUri) {
        setError('Please provide resume content either by pasting or uploading a file.');
        setIsLoading(false);
        return;
    }

    try {
      const result = await analyzeResume({ 
          resumeDataUri: dataUri,
          careerGoal: currentStudent.careerGoal 
        });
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
            Get instant, personalized feedback on your resume for your target role of <strong>{currentStudent.careerGoal}</strong>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Analyze Your Resume</CardTitle>
          <CardDescription>
            You can either paste your resume text below or upload a TXT/PDF file. The analysis will be tailored for a <strong>{currentStudent.careerGoal}</strong> position.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="resume-file">Upload Resume File</Label>
                    <div className="flex items-center gap-2">
                        <Input id="resume-file" type="file" onChange={handleFileChange} accept=".txt,.pdf" className="hidden" />
                        <Button type="button" variant="outline" onClick={() => document.getElementById('resume-file')?.click()}>
                            <Upload className="h-4 w-4 mr-2" />
                            Choose File
                        </Button>
                         {fileName && <span className="text-sm text-muted-foreground">{fileName}</span>}
                    </div>
                     <p className="text-xs text-muted-foreground">Supported files: .txt, .pdf</p>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Or
                        </span>
                    </div>
                </div>
                <FormField
                    control={form.control}
                    name="resumeText"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Paste Resume Text</FormLabel>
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
              </div>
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
                <CardDescription>Here's the feedback on your resume for a <strong>{currentStudent.careerGoal}</strong> role.</CardDescription>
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
