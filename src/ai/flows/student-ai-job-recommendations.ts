// 'use server';

/**
 * @fileOverview Provides personalized job recommendations to students based on their profile information.
 *
 * - getJobRecommendations - A function that returns job recommendations for a student.
 * - JobRecommendationsInput - The input type for the getJobRecommendations function.
 * - JobRecommendationsOutput - The return type for the getJobRecommendations function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobRecommendationsInputSchema = z.object({
  skills: z.string().describe('The skills of the student.'),
  department: z.string().describe('The department of the student.'),
  cgpa: z.number().describe('The CGPA of the student.'),
});
export type JobRecommendationsInput = z.infer<typeof JobRecommendationsInputSchema>;

const JobRecommendationsOutputSchema = z.object({
  jobRecommendations: z.string().describe('The job recommendations for the student.'),
  careerPaths: z.string().describe('The career paths for the student.'),
});
export type JobRecommendationsOutput = z.infer<typeof JobRecommendationsOutputSchema>;

export async function getJobRecommendations(input: JobRecommendationsInput): Promise<JobRecommendationsOutput> {
  return jobRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobRecommendationsPrompt',
  input: {schema: JobRecommendationsInputSchema},
  output: {schema: JobRecommendationsOutputSchema},
  prompt: `You are a career advisor. Based on the student's skills, department, and CGPA, provide job recommendations and potential career paths.

Skills: {{{skills}}}
Department: {{{department}}}
CGPA: {{{cgpa}}}

Job Recommendations:
Career Paths: `,
});

const jobRecommendationsFlow = ai.defineFlow(
  {
    name: 'jobRecommendationsFlow',
    inputSchema: JobRecommendationsInputSchema,
    outputSchema: JobRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
