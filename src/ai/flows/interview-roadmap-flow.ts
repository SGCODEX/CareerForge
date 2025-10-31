'use server';

/**
 * @fileOverview Provides an interview preparation roadmap based on user input.
 *
 * - getInterviewRoadmap: Analyzes job details and generates a study plan.
 * - InterviewRoadmapInput - The input type for the getInterviewRoadmap function.
 * - InterviewRoadmapOutput - The return type for the getInterviewRoadmap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InterviewRoadmapInputSchema = z.object({
  role: z.string().describe('The job title or role the user is interviewing for.'),
  company: z.string().describe('The name of the company.'),
  days: z.number().describe('The number of days the user has to prepare for the interview.'),
});
export type InterviewRoadmapInput = z.infer<typeof InterviewRoadmapInputSchema>;

const InterviewRoadmapOutputSchema = z.object({
  focusAreas: z.string().describe('A summary of the key technical skills and soft skills to focus on, based on the role and company.'),
  roadmap: z
    .array(
      z.object({
        stepTitle: z.string().describe('The title for this step of the preparation roadmap (e.g., "Week 1: Core Concepts").'),
        description: z
          .string()
          .describe('A paragraph describing the tasks and topics to cover in this step.'),
      })
    )
    .describe('A step-by-step preparation plan with a realistic timeline based on the number of days provided.'),
  potentialQuestions: z.string().describe('A list of 5-7 potential interview questions (technical and behavioral) derived from the job role and company.'),
});
export type InterviewRoadmapOutput = z.infer<typeof InterviewRoadmapOutputSchema>;

export async function getInterviewRoadmap(input: InterviewRoadmapInput): Promise<InterviewRoadmapOutput> {
  return interviewRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewRoadmapPrompt',
  input: { schema: InterviewRoadmapInputSchema },
  output: { schema: InterviewRoadmapOutputSchema },
  prompt: `You are an expert career coach for software engineers. Your task is to create a personalized interview preparation roadmap based on the provided job details.

**Interview Details:**
- **Role:** {{{role}}}
- **Company:** {{{company}}}
- **Days to Prepare:** {{{days}}}

---

**Your Task:**

1.  **Identify Focus Areas:**
    *   Based on the role and company, summarize the most critical technical skills (e.g., programming languages, data structures, algorithms, system design) and important soft skills (e.g., teamwork, communication, problem-solving) the user should prioritize.

2.  **Create a Preparation Roadmap:**
    *   Design a clear, step-by-step preparation plan that is realistic for the given number of days.
    *   Each step should have a title (e.g., "Days 1-3: Master Core Data Structures," "Day 4: System Design Fundamentals").
    *   For each step, provide a detailed paragraph explaining what the user should focus on.

3.  **Generate Potential Questions:**
    *   Based on the role and company, create a list of 5-7 potential interview questions.
    *   Include a mix of technical questions that test the required skills and behavioral questions tailored to the company's likely values.

Generate a response in the format defined by the output schema.`,
});

const interviewRoadmapFlow = ai.defineFlow(
  {
    name: 'interviewRoadmapFlow',
    inputSchema: InterviewRoadmapInputSchema,
    outputSchema: InterviewRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
