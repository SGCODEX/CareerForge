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
import { Loader2, Sparkles, ArrowLeft, Lightbulb, CheckCircle2, Upload, MessageSquare } from 'lucide-react';
import { getInterviewRoadmap, InterviewRoadmapOutput } from '@/ai/flows/interview-roadmap-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRouter } from 'next/navigation';
import { useInterviewPrep } from '@/hooks/use-interview-prep';

const formSchema = z.object({
  role: z.string(),
  company: z.string(),
  days: z.coerce.number(),
  jobDescriptionDataUri: z.string().optional(),
});

export default function InterviewPrepPage() {
  const router = useRouter();
  const { setJobDetails, setRoadmap, setHistory } = useInterviewPrep();
  
  const [analysis, setAnalysis] = useState<InterviewRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('manual');


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: '',
      company: '',
      days: 7,
      jobDescriptionDataUri: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf') {
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUri = e.target?.result as string;
            form.setValue('jobDescriptionDataUri', dataUri);
        };
        reader.readAsDataURL(file);
        setError(null);
      } else {
        setError('Please upload a PDF file.');
        setFileName(null);
        form.setValue('jobDescriptionDataUri', '');
      }
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    const input = activeTab === 'manual' 
      ? { role: values.role, company: values.company, days: values.days }
      : { jobDescriptionDataUri: values.jobDescriptionDataUri };

    if (activeTab === 'manual' && (!values.role || !values.company || !values.days)) {
        setError("Please fill in all manual fields.");
        setIsLoading(false);
        return;
    }
    if (activeTab === 'upload' && !values.jobDescriptionDataUri) {
        setError("Please upload a Job Description PDF.");
        setIsLoading(false);
        return;
    }

    try {
      const result = await getInterviewRoadmap(input);
      setAnalysis(result);
      // Set context for chat page
      setJobDetails(result.jobDetails);
      setRoadmap(result);
      setHistory([]); // Reset history for new session
    } catch (e) {
      console.error(e);
      setError('Failed to generate roadmap. Please try again.');
    }
    setIsLoading(false);
  }

  const handleStartChatting = () => {
    if (analysis) {
        router.push('/interviews/prep/chat');
    }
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
            Get a custom preparation roadmap by providing interview details.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Get Your Prep Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="manual">Manual Input</TabsTrigger>
              <TabsTrigger value="upload">Upload JD</TabsTrigger>
            </TabsList>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">
                <TabsContent value="manual">
                    <CardDescription className="mb-6">Provide the details for the role you're interviewing for.</CardDescription>
                    <div className="space-y-4">
                      <FormField name="role" render={({ field }) => ( <FormItem><FormLabel>Role Title</FormLabel><FormControl><Input placeholder="e.g., Software Engineer" {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField name="company" render={({ field }) => ( <FormItem><FormLabel>Company</FormLabel><FormControl><Input placeholder="e.g., Google" {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField name="days" render={({ field }) => ( <FormItem><FormLabel>Days to Prepare</FormLabel><FormControl><Input type="number" placeholder="e.g., 7" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                </TabsContent>
                <TabsContent value="upload">
                     <CardDescription className="mb-6">Upload the Job Description PDF to get a tailored plan.</CardDescription>
                     <div className="grid gap-2">
                        <Label htmlFor="jd-file">Job Description PDF</Label>
                        <div className="flex items-center gap-2">
                            <Input id="jd-file" type="file" onChange={handleFileChange} accept=".pdf" className="hidden" />
                            <Button type="button" variant="outline" onClick={() => document.getElementById('jd-file')?.click()}>
                                <Upload className="h-4 w-4 mr-2" />
                                Choose PDF File
                            </Button>
                            {fileName && <span className="text-sm text-muted-foreground">{fileName}</span>}
                        </div>
                         <p className="text-xs text-muted-foreground">Only .pdf files are supported.</p>
                    </div>
                </TabsContent>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating Roadmap...</>
                  ) : (
                    <><Sparkles className="mr-2 h-4 w-4" />Generate Prep Roadmap</>
                  )}
                </Button>
              </form>
            </Form>
          </Tabs>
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
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle>Your Personalized Interview Roadmap</CardTitle>
                        <CardDescription>Based on your input, here is a suggested plan.</CardDescription>
                    </div>
                    <Button onClick={handleStartChatting}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Chat with AI Coach
                    </Button>
                </div>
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
