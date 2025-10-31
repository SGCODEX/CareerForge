'use server';

/**
 * @fileOverview Provides an interview preparation roadmap based on user input (manual or JD).
 *
 * - getInterviewRoadmap: Analyzes job details and generates a study plan.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import pdf from 'pdf-parse';

export const InterviewRoadmapInputSchema = z.object({
  role: z.string().optional(),
  company: z.string().optional(),
  days: z.number().optional(),
  jobDescriptionDataUri: z.string().optional().describe("The Job Description file content as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type InterviewRoadmapInput = z.infer<typeof InterviewRoadmapInputSchema>;

export const InterviewRoadmapOutputSchema = z.object({
  jobDetails: z.string().describe('The key details of the job, extracted from the input.'),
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
  input: { schema: z.object({ jobDetails: z.string(), days: z.number().optional() }) },
  output: { schema: InterviewRoadmapOutputSchema },
  prompt: `You are an expert career coach for software engineers. Your task is to create a personalized interview preparation roadmap based on the provided job details.

**Job & Interview Details:**
{{{jobDetails}}}
{{#if days}}
**Days to Prepare:** {{{days}}}
{{/if}}

---

**Your Task:**

1.  **Extract Key Job Details:** From the information above, create a concise summary for the 'jobDetails' output field.
2.  **Identify Focus Areas:**
    *   Based on the role and company, summarize the most critical technical skills (e.g., programming languages, data structures, algorithms, system design) and important soft skills (e.g., teamwork, communication, problem-solving) the user should prioritize.
3.  **Create a Preparation Roadmap:**
    *   Design a clear, step-by-step preparation plan. If a number of days is provided, make the timeline realistic for that duration. Otherwise, create a general-purpose, week-by-week plan.
    *   Each step should have a title (e.g., "Days 1-3: Master Core Data Structures," "Week 1: System Design Fundamentals").
    *   For each step, provide a detailed paragraph explaining what the user should focus on.
4.  **Generate Potential Questions:**
    *   Based on the job details, create a list of 5-7 potential interview questions.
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
    let jobDetails = '';

    if (input.jobDescriptionDataUri) {
        const [header, base64Data] = input.jobDescriptionDataUri.split(',');
        const dataBuffer = Buffer.from(base64Data, 'base64');
        const pdfData = await pdf(dataBuffer);
        jobDetails = `Job Description Text: ${pdfData.text}`;
    } else {
        jobDetails = `Role: ${input.role}, Company: ${input.company}`;
    }
    
    const { output } = await prompt({ jobDetails, days: input.days });
    return output!;
  }
);
