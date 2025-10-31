'use server';

/**
 * @fileOverview Provides AI-powered course recommendations and learning roadmaps.
 *
 * - getCourseRecommendations: Generates a list of courses based on student skills.
 * - getCourseRoadmap: Generates a detailed learning roadmap for a specific course topic.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Schema for Course Recommendations
export const CourseSchema = z.object({
  title: z
    .string()
    .describe('The concise, clear title of the recommended course.'),
  description: z
    .string()
    .describe('A brief, one-sentence description of what the course covers.'),
  forSkills: z
    .array(z.string())
    .describe('A list of skills this course will help improve or develop.'),
});
export type Course = z.infer<typeof CourseSchema>;

const CourseRecommendationsInputSchema = z.object({
  skills: z.array(z.string()).describe("The student's current skills."),
});
export type CourseRecommendationsInput = z.infer<
  typeof CourseRecommendationsInputSchema
>;

const CourseRecommendationsOutputSchema = z.object({
  courses: z
    .array(CourseSchema)
    .describe('A list of 2-4 recommended courses.'),
});
export type CourseRecommendationsOutput = z.infer<
  typeof CourseRecommendationsOutputSchema
>;

// Schema for Course Roadmap
const CourseRoadmapInputSchema = z.object({
  courseTitle: z.string().describe('The title of the course.'),
});
export type CourseRoadmapInput = z.infer<typeof CourseRoadmapInputSchema>;

const CourseRoadmapOutputSchema = z.object({
  title: z.string().describe('The title of the course roadmap.'),
  roadmap: z
    .array(
      z.object({
        step: z.number().describe('The step number in the roadmap (e.g., 1, 2, 3).'),
        title: z.string().describe('The title for this step of the roadmap.'),
        description: z
          .string()
          .describe('A one-paragraph description of what to learn in this step.'),
      })
    )
    .describe('A step-by-step learning plan with 5-7 steps.'),
  resources: z
    .array(
      z.object({
        name: z.string().describe('The name of the resource (e.g., "freeCodeCamp", "MDN Docs").'),
        url: z.string().url().describe('The full URL to the resource.'),
        type: z.enum(['video', 'article', 'interactive', 'documentation']).describe('The type of the resource.'),
      })
    )
    .describe('A list of 3-5 high-quality, free online learning resources.'),
});
export type CourseRoadmapOutput = z.infer<typeof CourseRoadmapOutputSchema>;

// Flow for getting course recommendations
export async function getCourseRecommendations(
  input: CourseRecommendationsInput
): Promise<CourseRecommendationsOutput> {
  return courseRecommendationsFlow(input);
}

const recommendationsPrompt = ai.definePrompt({
  name: 'courseRecommendationsPrompt',
  input: { schema: CourseRecommendationsInputSchema },
  output: { schema: CourseRecommendationsOutputSchema },
  prompt: `You are a career advisor for university students. Based on the student's current skills, recommend 2 to 4 relevant courses or technologies they should learn next to enhance their career prospects.

For each course, provide a title, a short description, and which of their existing skills it complements or builds upon.

Student's Skills: {{{skills}}}
`,
});

const courseRecommendationsFlow = ai.defineFlow(
  {
    name: 'courseRecommendationsFlow',
    inputSchema: CourseRecommendationsInputSchema,
    outputSchema: CourseRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await recommendationsPrompt(input);
    return output!;
  }
);

// Flow for getting a course roadmap
export async function getCourseRoadmap(
  input: CourseRoadmapInput
): Promise<CourseRoadmapOutput> {
  return courseRoadmapFlow(input);
}

const roadmapPrompt = ai.definePrompt({
  name: 'courseRoadmapPrompt',
  input: { schema: CourseRoadmapInputSchema },
  output: { schema: CourseRoadmapOutputSchema },
  prompt: `You are an expert curriculum designer. Create a detailed learning roadmap for the following topic: {{{courseTitle}}}.

The roadmap should consist of 5-7 logical steps, starting from fundamentals and progressing to advanced concepts. Each step should have a clear title and a paragraph-long description of the topics to cover.

Additionally, provide a list of 3-5 high-quality, FREE online resources for learning this topic. Include a mix of resources like YouTube tutorials, official documentation, and interactive websites. For each resource, provide its name, a valid URL, and its type (e.g., video, article, documentation).

Generate the response in the specified output format.
`,
});

const courseRoadmapFlow = ai.defineFlow(
  {
    name: 'courseRoadmapFlow',
    inputSchema: CourseRoadmapInputSchema,
    outputSchema: CourseRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await roadmapPrompt(input);
    return output!;
  }
);
