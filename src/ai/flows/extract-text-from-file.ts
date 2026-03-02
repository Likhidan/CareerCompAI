'use server';
/**
 * @fileOverview Extracts text from various file formats (PDF, Images) using multimodal AI.
 *
 * - extractTextFromFile - A function that handles text extraction from a data URI.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractTextFromFileInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "The file content as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
  mimeType: z.string().describe('The MIME type of the file.'),
});

const ExtractTextFromFileOutputSchema = z.object({
  text: z.string().describe('The extracted text from the file.'),
});

export async function extractTextFromFile(input: {
  fileDataUri: string;
  mimeType: string;
}): Promise<{text: string}> {
  return extractTextFromFileFlow(input);
}

const extractTextFromFileFlow = ai.defineFlow(
  {
    name: 'extractTextFromFileFlow',
    inputSchema: ExtractTextFromFileInputSchema,
    outputSchema: ExtractTextFromFileOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: [
        { text: 'Extract all the text from this document or image accurately. Maintain the structure and content of the resume.' },
        { media: { url: input.fileDataUri, contentType: input.mimeType } },
      ],
    });

    return { text: output?.text ?? '' };
  }
);
