'use server';
/**
 * @fileOverview Analyzes a resume, detects skills, and suggests career paths.
 *
 * - analyzeResumeAndSuggestCareer - A function that handles the resume analysis and career suggestion process.
 * - AnalyzeResumeAndSuggestCareerInput - The input type for the analyzeResumeAndSuggestCareer function.
 * - AnalyzeResumeAndSuggestCareerOutput - The return type for the analyzeResumeAndSuggestCareer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeAndSuggestCareerInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content extracted from the uploaded resume.'),
});
export type AnalyzeResumeAndSuggestCareerInput = z.infer<
  typeof AnalyzeResumeAndSuggestCareerInputSchema
>;

const AnalyzeResumeAndSuggestCareerOutputSchema = z.object({
  detectedSkills: z
    .array(z.string())
    .describe('List of skills detected in the resume.'),
  careerSuggestions: z
    .array(z.string())
    .describe('List of suggested career paths based on the detected skills.'),
  resumeScore: z
    .number()
    .describe('A score representing how well the resume is written'),
});
export type AnalyzeResumeAndSuggestCareerOutput = z.infer<
  typeof AnalyzeResumeAndSuggestCareerOutputSchema
>;

export async function analyzeResumeAndSuggestCareer(
  input: AnalyzeResumeAndSuggestCareerInput
): Promise<AnalyzeResumeAndSuggestCareerOutput> {
  return analyzeResumeAndSuggestCareerFlow(input);
}

const analyzeResumeAndSuggestCareerPrompt = ai.definePrompt({
  name: 'analyzeResumeAndSuggestCareerPrompt',
  input: {schema: AnalyzeResumeAndSuggestCareerInputSchema},
  output: {schema: AnalyzeResumeAndSuggestCareerOutputSchema},
  prompt: `You are a career advisor. Analyze the following resume text to detect relevant skills and suggest suitable career paths. Also rate the resume quality on a scale of 0 to 100.

Resume Text: {{{resumeText}}}

Output should be in JSON format.

Consider these career paths: Data Analyst, Backend Developer, Machine Learning Engineer, NLP Engineer.

Include the resumeScore field indicating the resume's overall quality.`,
});

const analyzeResumeAndSuggestCareerFlow = ai.defineFlow(
  {
    name: 'analyzeResumeAndSuggestCareerFlow',
    inputSchema: AnalyzeResumeAndSuggestCareerInputSchema,
    outputSchema: AnalyzeResumeAndSuggestCareerOutputSchema,
  },
  async input => {
    const {output} = await analyzeResumeAndSuggestCareerPrompt(input);
    return output!;
  }
);
