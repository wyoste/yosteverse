'use server';

/**
 * @fileOverview An AI agent that suggests relevant content based on user query.
 *
 * - suggestContent - A function that suggests content based on user query.
 * - SuggestContentInput - The input type for the suggestContent function.
 * - SuggestContentOutput - The return type for the suggestContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestContentInputSchema = z.object({
  query: z.string().describe('The user query.'),
});
export type SuggestContentInput = z.infer<typeof SuggestContentInputSchema>;

const SuggestContentOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested content (project names, page names, etc.) relevant to the query.'),
});
export type SuggestContentOutput = z.infer<typeof SuggestContentOutputSchema>;

export async function suggestContent(input: SuggestContentInput): Promise<SuggestContentOutput> {
  return suggestContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestContentPrompt',
  input: {schema: SuggestContentInputSchema},
  output: {schema: SuggestContentOutputSchema},
  prompt: `You are a content suggestion expert for a personal website. The website has the following sections: Home, Resume, Music, Travel, and Portfolio. The Portfolio section has the following categories: Technical, Music, and Gardening.

Based on the user's query, suggest which sections or portfolio categories would be most relevant to their needs. Respond with a list of suggestions.

Query: {{{query}}}`,
});

const suggestContentFlow = ai.defineFlow(
  {
    name: 'suggestContentFlow',
    inputSchema: SuggestContentInputSchema,
    outputSchema: SuggestContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
