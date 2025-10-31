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
});
export type ResumeAnalysisInput = z.infer<typeof ResumeAnalysisInputSchema>;

const ResumeAnalysisOutputSchema = z.object({
  rating: z.number().min(1).max(10).describe('A rating of the resume on a scale of 1 to 10.'),
  suggestions: z.string().describe('Detailed suggestions for improving the resume.'),
  strengths: z.string().describe('Positive aspects of the resume.'),
});
export type ResumeAnalysisOutput = z.infer<typeof ResumeAnalysisOutputSchema>;

export async function analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysisOutput> {
  return resumeAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeAnalysisPrompt',
  input: { schema: z.object({ resumeText: z.string() }) },
  output: { schema: ResumeAnalysisOutputSchema },
  prompt: `You are an expert career coach and resume reviewer for university students applying for internships and jobs. Analyze the following resume text and provide a rating, strengths, and constructive suggestions for improvement.

The analysis should be tailored for a student audience. Be encouraging but also direct and clear in your feedback.

Resume Text:
{{{resumeText}}}

Provide a rating from 1 to 10.
Identify the key strengths of the resume.
Provide actionable suggestions for what to improve, focusing on clarity, impact, and formatting.`,
});

const resumeAnalysisFlow = ai.defineFlow(
  {
    name: 'resumeAnalysisFlow',
    inputSchema: ResumeAnalysisInputSchema,
    outputSchema: ResumeAnalysisOutputSchema,
  },
  async ({ resumeDataUri }) => {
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

    const { output } = await prompt({ resumeText });
    return output!;
  }
);
