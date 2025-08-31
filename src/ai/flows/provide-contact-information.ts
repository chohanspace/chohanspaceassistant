'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing contact information when the assistant cannot answer a question.
 *
 * The flow uses a prompt to generate a polite message suggesting the user contact support with the contact information.
 * The file exports:
 * - `provideContactInformation`: A function that triggers the flow.
 * - `ProvideContactInformationInput`: The input type for the `provideContactInformation` function.
 * - `ProvideContactInformationOutput`: The output type for the `provideContactInformation` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideContactInformationInputSchema = z.object({
  query: z.string().describe('The user query that the assistant could not answer.'),
});
export type ProvideContactInformationInput = z.infer<
  typeof ProvideContactInformationInputSchema
>;

const ProvideContactInformationOutputSchema = z.object({
  contactInformation: z
    .string()
    .describe(
      'A polite message suggesting the user contact support and providing the contact information (email or contact form).'
    ),
});
export type ProvideContactInformationOutput = z.infer<
  typeof ProvideContactInformationOutputSchema
>;

export async function provideContactInformation(
  input: ProvideContactInformationInput
): Promise<ProvideContactInformationOutput> {
  return provideContactInformationFlow(input);
}

const provideContactInformationPrompt = ai.definePrompt({
  name: 'provideContactInformationPrompt',
  input: {schema: ProvideContactInformationInputSchema},
  output: {schema: ProvideContactInformationOutputSchema},
  prompt: `You were unable to answer the following user query: {{{query}}}.
  Please provide a polite message suggesting the user contact support with the contact information.
  Our support email is support@chohanspace.com and our contact page is https://thechohan.space/contact.
  Keep the message short and friendly.
  Do not invent details about the business that aren’t in the context provided.`,
});

const provideContactInformationFlow = ai.defineFlow(
  {
    name: 'provideContactInformationFlow',
    inputSchema: ProvideContactInformationInputSchema,
    outputSchema: ProvideContactInformationOutputSchema,
  },
  async input => {
    const {output} = await provideContactInformationPrompt(input);
    return output!;
  }
);
