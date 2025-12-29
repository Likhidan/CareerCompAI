'use server';

/**
 * @fileOverview Summarizes a job description based on user skills.
 *
 * - summarizeJobDescriptionForUserSkills - A function that summarizes the job description based on user skills.
 * - SummarizeJobDescriptionForUserSkillsInput - The input type for the summarizeJobDescriptionForUserSkills function.
 * - SummarizeJobDescriptionForUserSkillsOutput - The return type for the summarizeJobDescriptionForUserSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeJobDescriptionForUserSkillsInputSchema = z.object({
  jobDescription: z.string().describe('The job description to summarize.'),
  userSkills: z.array(z.string()).describe('The skills of the user.'),
});
export type SummarizeJobDescriptionForUserSkillsInput = z.infer<typeof SummarizeJobDescriptionForUserSkillsInputSchema>;

const SummarizeJobDescriptionForUserSkillsOutputSchema = z.object({
  summary: z.string().describe('A summary of the job description highlighting the user skills match.'),
});
export type SummarizeJobDescriptionForUserSkillsOutput = z.infer<typeof SummarizeJobDescriptionForUserSkillsOutputSchema>;

export async function summarizeJobDescriptionForUserSkills(
  input: SummarizeJobDescriptionForUserSkillsInput
): Promise<SummarizeJobDescriptionForUserSkillsOutput> {
  return summarizeJobDescriptionForUserSkillsFlow(input);
}

const summarizeJobDescriptionForUserSkillsPrompt = ai.definePrompt({
  name: 'summarizeJobDescriptionForUserSkillsPrompt',
  input: {schema: SummarizeJobDescriptionForUserSkillsInputSchema},
  output: {schema: SummarizeJobDescriptionForUserSkillsOutputSchema},
  prompt: `You are an AI career coach. A user has the following skills:

  {{#each userSkills}}
  - {{{this}}}
  {{/each}}

  Summarize the following job description, highlighting how the user's skills match the job requirements:

  {{{jobDescription}}}
  `,
});

const summarizeJobDescriptionForUserSkillsFlow = ai.defineFlow(
  {
    name: 'summarizeJobDescriptionForUserSkillsFlow',
    inputSchema: SummarizeJobDescriptionForUserSkillsInputSchema,
    outputSchema: SummarizeJobDescriptionForUserSkillsOutputSchema,
  },
  async input => {
    const {output} = await summarizeJobDescriptionForUserSkillsPrompt(input);
    return output!;
  }
);
