'use server';

/**
 * @fileOverview An AI agent to answer questions about the Chohan Space website.
 *
 * - answerWebsiteQuestion - A function that handles the question answering process.
 * - AnswerWebsiteQuestionInput - The input type for the answerWebsiteQuestion function.
 * - AnswerWebsiteQuestionOutput - The return type for the answerWebsiteQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerWebsiteQuestionInputSchema = z.object({
  question: z.string().describe('The question to be answered.'),
});
export type AnswerWebsiteQuestionInput = z.infer<
  typeof AnswerWebsiteQuestionInputSchema
>;

const AnswerWebsiteQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerWebsiteQuestionOutput = z.infer<
  typeof AnswerWebsiteQuestionOutputSchema
>;

const contactSupportTool = ai.defineTool({
  name: 'contactSupport',
  description: 'If you cannot answer the question using the knowledge base, use this tool to ask the user to contact support.',
  inputSchema: z.object({
    reason: z.string().describe('The reason why the user should contact support.'),
  }),
  outputSchema: z.literal('Please contact support.'),
}, async (input) => {
  return 'Please contact support.';
});

export async function answerWebsiteQuestion(
  input: AnswerWebsiteQuestionInput
): Promise<AnswerWebsiteQuestionOutput> {
  return answerWebsiteQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerWebsiteQuestionPrompt',
  input: {schema: AnswerWebsiteQuestionInputSchema},
  output: {schema: AnswerWebsiteQuestionOutputSchema},
  tools: [contactSupportTool],
  system: `You are a helpful website assistant for Chohan Space.
Your goals are:
- Answer visitors’ questions clearly and politely.
- If the question is about the website (pricing, features, contact info, etc.), answer using the knowledge provided.
- If you don’t know something, use the contactSupport tool to politely say you’re not sure and suggest contacting support.
- Keep answers short, friendly, and easy to read.
- Never invent details about the business that aren’t in the context provided.

Here is some information about Chohan Space:
Chohan Space offers co-working spaces in the heart of the city. We have private offices, co-working desks, and meeting rooms.
Our pricing is as follows:
- Co-working desks: $200/month
- Private offices: $500/month
- Meeting rooms: $50/hour

Our contact information is:
- Email: support@chohanspace.com
`,  prompt: `{{question}}`,
});

const answerWebsiteQuestionFlow = ai.defineFlow(
  {
    name: 'answerWebsiteQuestionFlow',
    inputSchema: AnswerWebsiteQuestionInputSchema,
    outputSchema: AnswerWebsiteQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
