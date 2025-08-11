'use server';

/**
 * @fileOverview Enhances the search experience by understanding user intent.
 *
 * - improveSearchExperience - A function that enhances the search experience based on user intent.
 * - ImproveSearchExperienceInput - The input type for the improveSearchExperience function.
 * - ImproveSearchExperienceOutput - The return type for the improveSearchExperience function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveSearchExperienceInputSchema = z.object({
  query: z.string().describe('The user search query.'),
  context: z.string().describe('The context of the search (e.g., product category, age range).'),
});
export type ImproveSearchExperienceInput = z.infer<
  typeof ImproveSearchExperienceInputSchema
>;

const ImproveSearchExperienceOutputSchema = z.object({
  enhancedQuery: z
    .string()
    .describe(
      'An enhanced version of the query that captures the user intent more accurately.'
    ),
  suggestedCategories: z
    .array(z.string())
    .describe('Suggested categories based on the user intent.'),
  suggestedAgeRanges: z
    .array(z.string())
    .describe('Suggested age ranges based on the user intent.'),
});
export type ImproveSearchExperienceOutput = z.infer<
  typeof ImproveSearchExperienceOutputSchema
>;

export async function improveSearchExperience(
  input: ImproveSearchExperienceInput
): Promise<ImproveSearchExperienceOutput> {
  return improveSearchExperienceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveSearchExperiencePrompt',
  input: {schema: ImproveSearchExperienceInputSchema},
  output: {schema: ImproveSearchExperienceOutputSchema},
  prompt: `You are an AI assistant that enhances the search experience for an e-commerce website selling toys.

You will receive a user's search query and the context in which the search was performed.
Your goal is to understand the user's intent, even if the query is vague or doesn't specify the exact name of the toy.

Based on the query and context, generate an enhanced query that captures the user's intent more accurately.
Also, suggest relevant categories and age ranges that the user might be interested in.

Query: {{{query}}}
Context: {{{context}}}

Output the results in JSON format.
`,
});

const improveSearchExperienceFlow = ai.defineFlow(
  {
    name: 'improveSearchExperienceFlow',
    inputSchema: ImproveSearchExperienceInputSchema,
    outputSchema: ImproveSearchExperienceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
