'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mic, ChevronRight, History, BrainCircuit, Code, MessageSquare, Loader2, Sparkles } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getInterviewFeedback } from '@/ai/flows/mock-interview-flow';

type QuestionType = 'behavioral' | 'technical-quiz' | 'coding-challenge';

interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[]; // For quiz
}

interface InterviewHistory {
    question: Question;
    answer: string;
    feedback: string;
}

const mockQuestions: Record<QuestionType, Question[]> = {
  behavioral: [
    { id: 1, type: 'behavioral', text: 'Tell me about a time you faced a difficult challenge at work and how you handled it.' },
    { id: 2, type: 'behavioral', text: 'Describe a situation where you had to work with a difficult team member.' },
  ],
  'technical-quiz': [
    { id: 3, type: 'technical-quiz', text: 'What is the difference between `let`, `const`, and `var` in JavaScript?', options: ['Scope', 'Hoisting', 'Mutability', 'All of the above'] },
    { id: 4, type: 'technical-quiz', text: 'Which of the following is a CSS preprocessor?', options: ['Sass', 'React', 'Node.js', 'Webpack'] },
  ],
  'coding-challenge': [
    { id: 5, type: 'coding-challenge', text: 'Write a function to reverse a string.' },
    { id: 6, type: 'coding-challenge', text: 'Implement a function to find the factorial of a number.' },
  ],
};

export default function MockInterviewsPage() {
  const [questionType, setQuestionType] = useState<QuestionType>('behavioral');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [suggestedAnswer, setSuggestedAnswer] = useState<string | null>(null);
  const [history, setHistory] = useState<InterviewHistory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getNewQuestion = () => {
    setFeedback(null);
    setSuggestedAnswer(null);
    setAnswer('');
    setCurrentQuestion(null);
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const questions = mockQuestions[questionType];
      const newQuestion = questions[Math.floor(Math.random() * questions.length)];
      setCurrentQuestion(newQuestion);
      setIsLoading(false);
    }, 500);
  };

  const handleSubmitAnswer = async () => {
      if (!currentQuestion || !answer) return;
      setIsSubmitting(true);
      setFeedback(null);
      setSuggestedAnswer(null);
      
      try {
        const result = await getInterviewFeedback({
            question: currentQuestion.text,
            answer: answer,
            questionType: currentQuestion.type,
        });
        setFeedback(result.feedback);
        setSuggestedAnswer(result.suggestedAnswer);
        setHistory(prev => [{ question: currentQuestion, answer, feedback: result.feedback }, ...prev]);
      } catch (error) {
        console.error("Failed to get feedback:", error);
        setFeedback("Sorry, I couldn't process your answer right now. Please try again.");
      }

      setIsSubmitting(false);
  }

  const renderAnswerInput = () => {
    if (!currentQuestion) return null;

    switch (currentQuestion.type) {
      case 'behavioral':
        return (
          <Textarea
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="min-h-[150px] text-base"
          />
        );
      case 'technical-quiz':
        return (
          <RadioGroup value={answer} onValueChange={setAnswer} className="space-y-3">
            {currentQuestion.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="font-normal">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'coding-challenge':
        return (
          <Textarea
            placeholder="Write your code here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="min-h-[250px] font-mono bg-muted/50 text-sm"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Interview Panel */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mic className="h-6 w-6 mr-2 text-primary" />
              AI Mock Interview Session
            </CardTitle>
            <CardDescription>Select a question type and click "Get New Question" to start.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Select value={questionType} onValueChange={(v) => setQuestionType(v as QuestionType)}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select question type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="behavioral"><MessageSquare className="h-4 w-4 mr-2" />Behavioral</SelectItem>
                  <SelectItem value="technical-quiz"><BrainCircuit className="h-4 w-4 mr-2" />Technical Quiz</SelectItem>
                  <SelectItem value="coding-challenge"><Code className="h-4 w-4 mr-2" />Coding Challenge</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={getNewQuestion} disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ChevronRight className="h-4 w-4 mr-2" />}
                Get New Question
              </Button>
            </div>
          </CardContent>
        </Card>

        {currentQuestion && (
          <Card>
            <CardHeader>
              <CardTitle>Question:</CardTitle>
              <CardDescription className="text-base text-foreground pt-2">{currentQuestion.text}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-lg font-semibold">Your Answer:</Label>
                <div className="mt-2">
                    {renderAnswerInput()}
                </div>
              </div>
              <Button onClick={handleSubmitAnswer} disabled={isSubmitting || !answer}>
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Submit & Get Feedback
              </Button>
            </CardContent>
          </Card>
        )}

        {(feedback || suggestedAnswer) && (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-primary" />
                        AI Feedback
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {feedback && (
                        <Alert>
                            <AlertTitle className="font-semibold">Critique</AlertTitle>
                            <AlertDescription className="whitespace-pre-wrap mt-2">{feedback}</AlertDescription>
                        </Alert>
                    )}
                    {suggestedAnswer && (
                        <Alert variant="default">
                             <AlertTitle className="font-semibold">Suggested Approach</AlertTitle>
                            <AlertDescription className="whitespace-pre-wrap mt-2">{suggestedAnswer}</AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        )}
      </div>

      {/* History Panel */}
      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center">
                <History className="h-6 w-6 mr-2" />
                Session History
            </CardTitle>
            <CardDescription>Review your past questions and feedback.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-20rem)]">
                {history.length > 0 ? (
                    <div className="space-y-4 pr-4">
                        {history.map((item, index) => (
                            <div key={`${item.question.id}-${index}`} className="text-sm border-l-2 pl-3">
                                <p className="font-semibold">{item.question.text}</p>
                                <p className="text-muted-foreground mt-1 truncate">Your answer: {item.answer}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
                        Your practice questions will appear here.
                    </div>
                )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
