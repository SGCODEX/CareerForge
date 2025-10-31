'use server';

/**
 * @fileOverview Provides an interview preparation roadmap based on a job description.
 *
 * - getInterviewRoadmap: Analyzes a job description and generates a study plan.
 * - InterviewRoadmapInput - The input type for the getInterviewRoadmap function.
 * - InterviewRoadmapOutput - The return type for the getInterviewRoadmap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import pdf from 'pdf-parse';

const InterviewRoadmapInputSchema = z.object({
  jobDescriptionDataUri: z.string().describe("The job description file content as a data URI. Expected format: 'data:application/pdf;base64,<encoded_data>'."),
});
export type InterviewRoadmapInput = z.infer<typeof InterviewRoadmapInputSchema>;

const InterviewRoadmapOutputSchema = z.object({
  focusAreas: z.string().describe('A summary of the key technical skills and soft skills to focus on, based on the job description.'),
  roadmap: z
    .array(
      z.object({
        stepTitle: z.string().describe('The title for this step of the preparation roadmap (e.g., "Week 1: Core Concepts").'),
        description: z
          .string()
          .describe('A paragraph describing the tasks and topics to cover in this step.'),
      })
    )
    .describe('A step-by-step preparation plan with 3-5 steps.'),
  potentialQuestions: z.string().describe('A list of 5-7 potential interview questions (technical and behavioral) derived from the job description.'),
});
export type InterviewRoadmapOutput = z.infer<typeof InterviewRoadmapOutputSchema>;

export async function getInterviewRoadmap(input: InterviewRoadmapInput): Promise<InterviewRoadmapOutput> {
  return interviewRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewRoadmapPrompt',
  input: { schema: z.object({ jobDescriptionText: z.string() }) },
  output: { schema: InterviewRoadmapOutputSchema },
  prompt: `You are an expert career coach for software engineers. Your task is to create a personalized interview preparation roadmap based on the provided job description text.

**Job Description Text:**
{{{jobDescriptionText}}}

---

**Your Task:**

1.  **Identify Focus Areas:**
    *   Analyze the job description and summarize the most critical technical skills (e.g., programming languages, frameworks, databases, tools) and important soft skills (e.g., teamwork, communication, problem-solving).

2.  **Create a Preparation Roadmap:**
    *   Design a clear, step-by-step preparation plan with 3 to 5 logical steps.
    *   Each step should have a title (e.g., "Step 1: Master the Fundamentals," "Step 2: Project Deep Dive & STAR Method").
    *   For each step, provide a detailed paragraph explaining what the user should focus on. This could include reviewing specific technologies, preparing stories for behavioral questions, or practicing coding problems related to the company's domain.

3.  **Generate Potential Questions:**
    *   Based on the skills and responsibilities listed in the job description, create a list of 5-7 potential interview questions.
    *   Include a mix of technical questions that test the required skills and behavioral questions tailored to the role.

Generate a response in the format defined by the output schema.`,
});

const interviewRoadmapFlow = ai.defineFlow(
  {
    name: 'interviewRoadmapFlow',
    inputSchema: InterviewRoadmapInputSchema,
    outputSchema: InterviewRoadmapOutputSchema,
  },
  async ({ jobDescriptionDataUri }) => {
    let jobDescriptionText = '';
    
    const [header, base64Data] = jobDescriptionDataUri.split(',');
    const mimeType = header.match(/:(.*?);/)?.[1];
    const dataBuffer = Buffer.from(base64Data, 'base64');

    if (mimeType === 'application/pdf') {
      const pdfData = await pdf(dataBuffer);
      jobDescriptionText = pdfData.text;
    } else {
        throw new Error('Invalid file type. Only PDF is supported.');
    }

    if (!jobDescriptionText) {
        throw new Error('Could not extract text from the job description file.');
    }

    const { output } = await prompt({ jobDescriptionText });
    return output!;
  }
);
