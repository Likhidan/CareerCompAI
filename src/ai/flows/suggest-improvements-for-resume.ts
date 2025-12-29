'use server';
/**
 * @fileOverview Suggests improvements for a given resume.
 *
 * - suggestImprovementsForResume - A function that handles the resume improvement suggestions.
 * - SuggestImprovementsForResumeInput - The input type for the suggestImprovementsForResume function.
 * - SuggestImprovementsForResumeOutput - The return type for the suggestImprovementsForResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovementsForResumeInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content extracted from the uploaded resume.'),
});
export type SuggestImprovementsForResumeInput = z.infer<
  typeof SuggestImprovementsForResumeInputSchema
>;

const SuggestImprovementsForResumeOutputSchema = z.object({
  suggestedImprovements: z
    .array(z.string())
    .describe('List of suggested improvements for the resume.'),
});
export type SuggestImprovementsForResumeOutput = z.infer<
  typeof SuggestImprovementsForResumeOutputSchema
>;

export async function suggestImprovementsForResume(
  input: SuggestImprovementsForResumeInput
): Promise<SuggestImprovementsForResumeOutput> {
  return suggestImprovementsForResumeFlow(input);
}

const suggestImprovementsForResumePrompt = ai.definePrompt({
  name: 'suggestImprovementsForResumePrompt',
  input: {schema: SuggestImprovementsForResumeInputSchema},
  output: {schema: SuggestImprovementsForResumeOutputSchema},
  prompt: `You are a resume expert. Provide a list of suggested improvements for the following resume text.

Resume Text: {{{resumeText}}}

Output should be in JSON format. Focus on actionable improvements related to formatting, content, and skills.`,
});

const suggestImprovementsForResumeFlow = ai.defineFlow(
  {
    name: 'suggestImprovementsForResumeFlow',
    inputSchema: SuggestImprovementsForResumeInputSchema,
    outputSchema: SuggestImprovementsForResumeOutputSchema,
  },
  async input => {
    const {output} = await suggestImprovementsForResumePrompt(input);
    return output!;
  }
);
