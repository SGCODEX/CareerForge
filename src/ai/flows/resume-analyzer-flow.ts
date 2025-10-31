'use server';

/**
 * @fileOverview Provides resume analysis and suggestions.
 *
 * - analyzeResume - A function that analyzes a resume and provides feedback.
 * - ResumeAnalysisInput - The input type for the analyzeResume function.
 * - ResumeAnalysisOutput - The return type for the analyzeResume function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import pdf from 'pdf-parse';

const ResumeAnalysisInputSchema = z.object({
  resumeDataUri: z.string().describe("The resume file content as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  careerGoal: z.string().describe('The desired career goal for which the resume should be tailored.'),
});
export type ResumeAnalysisInput = z.infer<typeof ResumeAnalysisInputSchema>;

const ResumeAnalysisOutputSchema = z.object({
  rating: z.number().min(1).max(10).describe('A rating of the resume on a scale of 1 to 10 for the specified career goal.'),
  suggestions: z.string().describe('Detailed suggestions for improving the resume to better fit the career goal.'),
  strengths: z.string().describe('Positive aspects of the resume, particularly those relevant to the career goal.'),
});
export type ResumeAnalysisOutput = z.infer<typeof ResumeAnalysisOutputSchema>;

export async function analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysisOutput> {
  return resumeAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeAnalysisPrompt',
  input: { schema: z.object({ resumeText: z.string(), careerGoal: z.string() }) },
  output: { schema: ResumeAnalysisOutputSchema },
  prompt: `You are an expert career coach and resume reviewer for university students. Analyze the following resume text, keeping in mind that the student's goal is to get a job as a {{{careerGoal}}}.

Provide a rating, strengths, and constructive suggestions tailored to this specific career path. The feedback should be encouraging but also direct, clear, and actionable.

**Target Role:** {{{careerGoal}}}

**Resume Text:**
{{{resumeText}}}

- **Rating (1-10):** How well is this resume tailored for a {{{careerGoal}}} role?
- **Strengths:** What parts of the resume are strong and relevant for this career path?
- **Suggestions for Improvement:** What specific, actionable changes can the student make to better target a {{{careerGoal}}} position? Focus on keywords, project descriptions, and overall alignment.`,
});

const resumeAnalysisFlow = ai.defineFlow(
  {
    name: 'resumeAnalysisFlow',
    inputSchema: ResumeAnalysisInputSchema,
    outputSchema: ResumeAnalysisOutputSchema,
  },
  async ({ resumeDataUri, careerGoal }) => {
    let resumeText = '';
    
    const [header, base64Data] = resumeDataUri.split(',');
    const mimeType = header.match(/:(.*?);/)?.[1];
    const dataBuffer = Buffer.from(base64Data, 'base64');

    if (mimeType === 'application/pdf') {
      const pdfData = await pdf(dataBuffer);
      resumeText = pdfData.text;
    } else {
      resumeText = dataBuffer.toString('utf-8');
    }

    if (!resumeText) {
        throw new Error('Could not extract text from the resume.');
    }

    const { output } = await prompt({ resumeText, careerGoal });
    return output!;
  }
);
