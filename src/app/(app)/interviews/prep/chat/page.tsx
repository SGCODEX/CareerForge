'use client';

import { useState, useRef, useEffect } from 'react';
import { useInterviewPrep } from '@/hooks/use-interview-prep';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Send, Sparkles, Loader2, User, Bot } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { interviewChat } from '@/ai/flows/interview-chat-flow';

export default function InterviewChatPage() {
  const { jobDetails, roadmap, history, setHistory } = useInterviewPrep();
  const router = useRouter();
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!roadmap) {
      router.push('/interviews/prep');
    }
  }, [roadmap, router]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [history]);

  const handleSendMessage = async () => {
    if (!question.trim() || !roadmap || isLoading) return;

    const userMessage = { role: 'user' as const, content: question };
    setIsLoading(true);
    setHistory((prev) => [...prev, userMessage]);
    setQuestion('');

    try {
      const response = await interviewChat({
        jobDetails: jobDetails,
        roadmap: JSON.stringify(roadmap),
        history: history,
        question: question,
      });

      const aiMessage = { role: 'model' as const, content: response };
      setHistory((prev) => [...prev, aiMessage]);

    } catch (error) {
      console.error('Failed to get chat response:', error);
      const errorMessage = { role: 'model' as const, content: "Sorry, I ran into an error. Please try again." };
      setHistory((prev) => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  if (!roadmap) {
    return null; // or a loading spinner, redirecting anyway
  }

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-10rem)] flex flex-col">
      <Button asChild variant="outline" className="mb-4 self-start">
        <Link href="/interviews/prep">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Prep
        </Link>
      </Button>
      <Card className="flex-grow flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-primary" />
            AI Interview Coach
          </CardTitle>
          <CardDescription>Ask follow-up questions about your generated roadmap.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col overflow-hidden">
          <ScrollArea className="flex-grow pr-4 -mr-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {history.map((message, index) => (
                <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                  {message.role === 'model' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground"><Bot size={20} /></div>}
                  <div className={`p-3 rounded-lg max-w-[80%] ${message.role === 'user' ? 'bg-secondary' : 'bg-muted/60'}`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === 'user' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary flex items-center justify-center"><User size={20} /></div>}
                </div>
              ))}
               {isLoading && history[history.length - 1]?.role === 'user' && (
                    <div className="flex items-start gap-3">
                         <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground"><Bot size={20} /></div>
                         <div className="p-3 rounded-lg bg-muted/60">
                             <Loader2 className="h-5 w-5 animate-spin" />
                         </div>
                    </div>
               )}
            </div>
          </ScrollArea>
          <div className="mt-4 flex items-center gap-2 pt-4 border-t">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question about your roadmap..."
              disabled={isLoading}
            />
            <Button onClick={handleSendMessage} disabled={isLoading || !question.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
