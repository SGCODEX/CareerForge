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
import {z} from 'zod';

const JobRecommendationsInputSchema = z.object({
  skills: z.string().describe('The skills of the student.'),
  department: z.string().describe('The department of the student.'),
  cgpa: z.number().describe('The CGPA of the student.'),
  careerGoal: z.string().describe('The desired career goal of the student.'),
});
export type JobRecommendationsInput = z.infer<typeof JobRecommendationsInputSchema>;

const JobRecommendationsOutputSchema = z.object({
  jobRecommendations: z.string().describe('The job recommendations for the student, tailored to their career goal.'),
  careerPaths: z.string().describe('The career paths for the student, tailored to their career goal.'),
});
export type JobRecommendationsOutput = z.infer<typeof JobRecommendationsOutputSchema>;

export async function getJobRecommendations(input: JobRecommendationsInput): Promise<JobRecommendationsOutput> {
  return jobRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobRecommendationsPrompt',
  input: {schema: JobRecommendationsInputSchema},
  output: {schema: JobRecommendationsOutputSchema},
  prompt: `You are an expert career advisor for university students. Based on the student's profile, provide job recommendations and potential career paths that align with their stated career goal.

**Student Profile:**
- **Career Goal:** {{{careerGoal}}}
- **Skills:** {{{skills}}}
- **Department:** {{{department}}}
- **CGPA:** {{{cgpa}}}

Provide specific job titles and suggest career trajectories that are highly relevant to their goal.`,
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
