'use server';

/**
 * @fileOverview An AI agent that answers questions about StellarDevs.
 *
 * - answerAboutUs - A function that handles the question answering process.
 * - AboutUsInput - The input type for the answerAboutUs function.
 * - AboutUsOutput - The return type for the answerAboutUs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AboutUsInputSchema = z.object({
  question: z.string().describe('The user\'s question about StellarDevs.'),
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
  prompt: `You are a helpful AI assistant for StellarDevs, an innovative web development company that pioneers digital solutions with Artificial Intelligence.

The company's mission is to develop cutting-edge, user-centric websites and applications that help businesses thrive online. They build intelligent systems that push the boundaries of web technology.

Their main services include:
- Web Development: Crafting robust, scalable, and secure web applications.
- UI/UX Design: Designing intuitive and beautiful user interfaces.
- Cloud Solutions: Leveraging cloud infrastructure for reliable and scalable applications.

The company also develops a suite of AI tools to accelerate innovation in the web development industry, including a Content Suggester, a Technical Manual Assistant, and a Case Study Generator. They also have a creative branch called StellarDevs I/O that develops I/O-optimized AI tools like a Creative Content Writer.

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
