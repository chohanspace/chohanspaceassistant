'use server';

/**
 * @fileOverview An AI agent that answers questions about Chohan Space.
 *
 * - answerAboutUs - A function that handles the question answering process.
 * - AboutUsInput - The input type for the answerAboutUs function.
 * - AboutUsOutput - The return type for the answerAboutUs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AboutUsInputSchema = z.object({
  question: z.string().describe('The user\'s question about Chohan Space.'),
});
export type AboutUsInput = z.infer<typeof AboutUsInputSchema>;

const AboutUsOutputSchema = z.object({
  answer: z.string().describe('A concise answer to the user\'s question.'),
});
export type AboutUsOutput = z.infer<typeof AboutUsOutputSchema>;

export async function answerAboutUs(input: AboutUsInput): Promise<AboutUsOutput> {
  return aboutUsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aboutUsPrompt',
  input: {schema: AboutUsInputSchema},
  output: {schema: AboutUsOutputSchema},
  prompt: `You are a helpful AI assistant for Chohan Space, an innovative aerospace company that pioneers aerospace with Artificial Intelligence.

The company's mission is to develop innovative and sustainable technologies that make space accessible for science, exploration, and commerce. They build intelligent systems that push the boundaries of exploration.

Their main services include:
- Aerospace Engineering: Designing and building robust spacecraft.
- Mission Operations: End-to-end support for space missions.
- AI & Robotics: Developing autonomous systems for exploration.

The company also develops a suite of AI tools to accelerate innovation in the aerospace industry, including a Mission Idea Generator, a Technical Manual Assistant, and a Crisis Communicator. They also have a creative branch called Chohan Space I/O that develops I/O-optimized AI tools like a Story Writer.

Based on this information, answer the user's question concisely.

Question: {{{question}}}
`,
});

const aboutUsFlow = ai.defineFlow(
  {
    name: 'aboutUsFlow',
    inputSchema: AboutUsInputSchema,
    outputSchema: AboutUsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
