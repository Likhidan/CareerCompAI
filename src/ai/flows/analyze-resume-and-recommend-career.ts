'use server';
/**
 * @fileOverview Analyzes a resume, detects skills, and suggests personalized career recommendations.
 *
 * - analyzeResumeAndRecommendCareer - A function that handles the resume analysis and career recommendation process.
 * - AnalyzeResumeAndRecommendCareerInput - The input type for the analyzeResumeAndRecommendCareer function.
 * - AnalyzeResumeAndRecommendCareerOutput - The return type for the analyzeResumeAndRecommendCareer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeAndRecommendCareerInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content extracted from the uploaded resume.'),
});
export type AnalyzeResumeAndRecommendCareerInput = z.infer<
  typeof AnalyzeResumeAndRecommendCareerInputSchema
>;

const AnalyzeResumeAndRecommendCareerOutputSchema = z.object({
  detectedSkills: z
    .array(z.string())
    .describe('List of skills detected in the resume.'),
  careerRecommendations: z
    .array(z.string())
    .describe('List of personalized career paths based on the detected skills.'),
  skillStrengthVisualization: z
    .array(z.object({skill: z.string(), strength: z.number()}))
    .describe('Data for visualizing skill strength (skill name and strength value).'),
  resumeJobMatchScore: z
    .number()
    .describe('A score representing how well the resume matches available jobs (percentage).'),
});
export type AnalyzeResumeAndRecommendCareerOutput = z.infer<
  typeof AnalyzeResumeAndRecommendCareerOutputSchema
>;


export async function analyzeResumeAndRecommendCareer(
  input: AnalyzeResumeAndRecommendCareerInput
): Promise<AnalyzeResumeAndRecommendCareerOutput> {
  return analyzeResumeAndRecommendCareerFlow(input);
}

const analyzeResumeAndRecommendCareerPrompt = ai.definePrompt({
  name: 'analyzeResumeAndRecommendCareerPrompt',
  input: {schema: AnalyzeResumeAndRecommendCareerInputSchema},
  output: {schema: AnalyzeResumeAndRecommendCareerOutputSchema},
  prompt: `You are a career advisor. Analyze the following resume text to detect relevant skills and suggest suitable career paths. Also provide data for skill strength visualization and a resume job match score.

Resume Text: {{{resumeText}}}

Output should be in JSON format. Include the following fields:
- detectedSkills: List of skills detected in the resume.
- careerRecommendations: List of personalized career paths based on the detected skills.
- skillStrengthVisualization: Data for visualizing skill strength (skill name and strength value).
- resumeJobMatchScore: A score representing how well the resume matches available jobs (percentage).

Consider these career paths: Data Analyst, Backend Developer, Machine Learning Engineer, NLP Engineer.
`,
});

const analyzeResumeAndRecommendCareerFlow = ai.defineFlow(
  {
    name: 'analyzeResumeAndRecommendCareerFlow',
    inputSchema: AnalyzeResumeAndRecommendCareerInputSchema,
    outputSchema: AnalyzeResumeAndRecommendCareerOutputSchema,
  },
  async input => {
    const {output} = await analyzeResumeAndRecommendCareerPrompt(input);
    return output!;
  }
);
