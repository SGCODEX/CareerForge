'use server';

/**
 * @fileOverview Provides a conversational AI chat for interview preparation.
 *
 * - interviewChatFlow: Handles a user's follow-up question based on a generated roadmap.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const InterviewChatInputSchema = z.object({
  jobDetails: z.string().describe('The original job details (from manual input or JD).'),
  roadmap: z.string().describe('The previously generated preparation roadmap.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The history of the conversation so far.'),
  question: z.string().describe("The user's latest follow-up question."),
});
export type InterviewChatInput = z.infer<typeof InterviewChatInputSchema>;

export const InterviewChatOutputSchema = z.string().describe('The AI\'s response to the user\'s question.');
export type InterviewChatOutput = z.infer<typeof InterviewChatOutputSchema>;

export async function interviewChat(input: InterviewChatInput): Promise<InterviewChatOutput> {
  return interviewChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewChatPrompt',
  input: { schema: InterviewChatInputSchema },
  output: { schema: InterviewChatOutputSchema },
  prompt: `You are an expert career coach AI. Your role is to help a user prepare for an interview by answering their follow-up questions.

You have the following context:
1.  **Job Details:** {{{jobDetails}}}
2.  **Original Roadmap:** You previously generated this preparation roadmap for the user.
    {{{roadmap}}}
3.  **Conversation History:**
    {{#each history}}
    - **{{role}}**: {{content}}
    {{/each}}

**User's new question:** {{{question}}}

---

**Your Task:**
Based on all the provided context (job details, original roadmap, and conversation history), provide a helpful, concise, and direct answer to the user's latest question. Do not repeat information they already have unless they ask for clarification. Be encouraging and act as a personal coach.`,
});

const interviewChatFlow = ai.defineFlow(
  {
    name: 'interviewChatFlow',
    inputSchema: InterviewChatInputSchema,
    outputSchema: InterviewChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
