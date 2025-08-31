'use server';

/**
 * @fileOverview This flow handles questions that the assistant doesn't know the answer to.
 *
 * - handleUnknownQuestion - A function that politely informs the user and suggests contacting support.
 * - HandleUnknownQuestionInput - The input type for the handleUnknownQuestion function.
 * - HandleUnknownQuestionOutput - The return type for the handleUnknownQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleUnknownQuestionInputSchema = z.object({
  question: z.string().describe('The question the user asked.'),
});
export type HandleUnknownQuestionInput = z.infer<typeof HandleUnknownQuestionInputSchema>;

const HandleUnknownQuestionOutputSchema = z.object({
  answer: z.string().describe('The assistant\'s response.'),
});
export type HandleUnknownQuestionOutput = z.infer<typeof HandleUnknownQuestionOutputSchema>;

export async function handleUnknownQuestion(input: HandleUnknownQuestionInput): Promise<HandleUnknownQuestionOutput> {
  return handleUnknownQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'handleUnknownQuestionPrompt',
  input: {schema: HandleUnknownQuestionInputSchema},
  output: {schema: HandleUnknownQuestionOutputSchema},
  prompt: `I am unable to answer your question about "{{{question}}}". Please contact support for further assistance.`,
});

const handleUnknownQuestionFlow = ai.defineFlow(
  {
    name: 'handleUnknownQuestionFlow',
    inputSchema: HandleUnknownQuestionInputSchema,
    outputSchema: HandleUnknownQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
