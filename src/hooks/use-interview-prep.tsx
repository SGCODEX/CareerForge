'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { InterviewRoadmapOutput } from '@/ai/flows/interview-roadmap-flow';

interface InterviewPrepContextType {
  jobDetails: string;
  setJobDetails: (details: string) => void;
  roadmap: InterviewRoadmapOutput | null;
  setRoadmap: (roadmap: InterviewRoadmapOutput | null) => void;
  history: { role: 'user' | 'model'; content: string }[];
  setHistory: React.Dispatch<React.SetStateAction<{ role: 'user' | 'model'; content: string }[]>>;
}

const InterviewPrepContext = createContext<InterviewPrepContextType | undefined>(undefined);

export function InterviewPrepProvider({ children }: { children: React.ReactNode }) {
  const [jobDetails, setJobDetails] = useState('');
  const [roadmap, setRoadmap] = useState<InterviewRoadmapOutput | null>(null);
  const [history, setHistory] = useState<{ role: 'user' | 'model'; content: string }[]>([]);

  const value = useMemo(() => ({
    jobDetails,
    setJobDetails,
    roadmap,
    setRoadmap,
    history,
    setHistory,
  }), [jobDetails, roadmap, history]);

  return (
    <InterviewPrepContext.Provider value={value}>
      {children}
    </InterviewPrepContext.Provider>
  );
}

export function useInterviewPrep() {
  const context = useContext(InterviewPrepContext);
  if (context === undefined) {
    throw new Error('useInterviewPrep must be used within an InterviewPrepProvider');
  }
  return context;
}
