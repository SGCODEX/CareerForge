'use client';

import { useState, useEffect } from 'react';
import {
  getCourseRoadmap,
  CourseRoadmapOutput,
} from '@/ai/flows/course-recommendation-flow';
import { Loader2, ExternalLink, Video, FileText, MousePointerClick, Book } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';

interface CourseRoadmapProps {
  courseTitle: string;
}

const iconMapping = {
    video: <Video className="h-4 w-4" />,
    article: <FileText className="h-4 w-4" />,
    interactive: <MousePointerClick className="h-4 w-4" />,
    documentation: <Book className="h-4 w-4" />,
}

export default function CourseRoadmap({ courseTitle }: CourseRoadmapProps) {
  const [roadmap, setRoadmap] = useState<CourseRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoadmap = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getCourseRoadmap({ courseTitle });
        setRoadmap(result);
      } catch (e) {
        console.error(e);
        setError('Failed to load learning roadmap. Please try again.');
      }
      setIsLoading(false);
    };
    fetchRoadmap();
  }, [courseTitle]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Generating your learning roadmap...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 text-destructive">
        {error}
      </div>
    );
  }

  if (!roadmap) {
    return null;
  }

  return (
    <ScrollArea className="h-[60vh]">
        <div className="pr-6 space-y-6">
            <div>
                <h3 className="text-lg font-semibold mb-4">Learning Steps</h3>
                <Accordion type="single" collapsible defaultValue="item-0">
                {roadmap.roadmap.map((step, index) => (
                    <AccordionItem value={`item-${index}`} key={step.step}>
                    <AccordionTrigger>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                                {step.step}
                            </div>
                            <span className="text-left">{step.title}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-16 text-muted-foreground">
                        {step.description}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </div>
            
            <Separator />
            
            <div>
                <h3 className="text-lg font-semibold mb-4">Free Resources</h3>
                <div className="space-y-3">
                    {roadmap.resources.map((resource) => (
                        <a
                            key={resource.url}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className="text-primary">{iconMapping[resource.type]}</div>
                                <div>
                                    <p className="font-medium">{resource.name}</p>
                                    <p className="text-xs text-muted-foreground capitalize">{resource.type}</p>
                                </div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </ScrollArea>
  );
}
