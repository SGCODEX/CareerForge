'use server';

/**
 * @fileOverview Provides AI-powered feedback for mock interview answers.
 *
 * - getInterviewFeedback - A function that analyzes an interview answer and provides feedback.
 * - InterviewFeedbackInput - The input type for the getInterviewFeedback function.
 * - InterviewFeedbackOutput - The return type for the getInterviewFeedback function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InterviewFeedbackInputSchema = z.object({
  question: z.string().describe('The interview question that was asked.'),
  answer: z.string().describe("The user's answer to the question."),
  questionType: z.enum(['behavioral', 'technical-quiz', 'coding-challenge']).describe('The type of interview question.'),
});
export type InterviewFeedbackInput = z.infer<typeof InterviewFeedbackInputSchema>;

const InterviewFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Detailed, constructive feedback on the user\'s answer. This should be specific and actionable, providing clear examples for improvement.'),
  suggestedAnswer: z.string().describe('An example of a strong, well-structured answer to the same question.'),
});
export type InterviewFeedbackOutput = z.infer<typeof InterviewFeedbackOutputSchema>;

export async function getInterviewFeedback(input: InterviewFeedbackInput): Promise<InterviewFeedbackOutput> {
  return interviewFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewFeedbackPrompt',
  input: { schema: InterviewFeedbackInputSchema },
  output: { schema: InterviewFeedbackOutputSchema },
  prompt: `You are an expert career coach and interviewer for a top tech company. Your task is to provide feedback on a user's answer to an interview question.

Analyze the user's answer based on the question and question type provided.

**Question Details:**
- **Question:** {{{question}}}
- **Question Type:** {{{questionType}}}

**User's Answer:**
{{{answer}}}

---

**Your Task:**

1.  **Provide Detailed Feedback:**
    *   Start by acknowledging any strengths in the answer.
    *   Provide specific, constructive criticism. Be direct but encouraging.
    *   If it's a behavioral question, evaluate if the user used a clear structure like the STAR method (Situation, Task, Action, Result).
    *   If it's a technical quiz, assess the accuracy and completeness of the answer.
    *   If it's a coding challenge, evaluate correctness, efficiency (time/space complexity), and code clarity/style. Do not just run the code; analyze the logic.

2.  **Provide a Suggested Answer:**
    *   Write an ideal, well-explained sample answer for the same question.
    *   For behavioral questions, this should clearly follow the STAR method.
    *   For technical questions, it should be accurate and comprehensive.
    *   For coding challenges, provide a clean, efficient, and well-commented code solution.

Generate a response in the format defined by the output schema.`,
});

const interviewFeedbackFlow = ai.defineFlow(
  {
    name: 'interviewFeedbackFlow',
    inputSchema: InterviewFeedbackInputSchema,
    outputSchema: InterviewFeedbackOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
