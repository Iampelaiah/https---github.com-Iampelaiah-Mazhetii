
'use server';
/**
 * @fileOverview AI flow for analyzing portfolio project photos.
 * Identifies work done and suggests professional descriptions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeProjectInputSchema = z.object({
  photoDataUri: z.string().describe("A photo of the completed work as a data URI."),
});
export type AnalyzeProjectInput = z.infer<typeof AnalyzeProjectInputSchema>;

const AnalyzeProjectOutputSchema = z.object({
  identifiedTrade: z.string().describe("The trade identified in the photo (e.g., Plumbing, Painting)."),
  description: z.string().describe("A professional description of the work shown in the photo."),
  suggestedTags: z.array(z.string()).describe("Short tags for categorization."),
});
export type AnalyzeProjectOutput = z.infer<typeof AnalyzeProjectOutputSchema>;

export async function analyzeProjectPhoto(input: AnalyzeProjectInput): Promise<AnalyzeProjectOutput> {
  return analyzeProjectPhotoFlow(input);
}

const analyzeProjectPrompt = ai.definePrompt({
  name: 'analyzeProjectPrompt',
  input: { schema: AnalyzeProjectInputSchema },
  output: { schema: AnalyzeProjectOutputSchema },
  prompt: `You are an expert artisan assistant. Analyze this photo of a completed service project.
  
  Your goal is to:
  1. Identify the specific trade work performed.
  2. Write a clean, professional, and punchy description that highlights quality craftsmanship for a premium marketplace.
  3. Suggest 3-4 relevant tags.
  
  Focus on technical details (e.g., "finished with matte primer", "leak-proof copper piping", "precise weld joints") but keep it accessible to customers.
  
  Photo: {{media url=photoDataUri}}`,
});

const analyzeProjectPhotoFlow = ai.defineFlow(
  {
    name: 'analyzeProjectPhotoFlow',
    inputSchema: AnalyzeProjectInputSchema,
    outputSchema: AnalyzeProjectOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeProjectPrompt(input);
    if (!output) throw new Error("Could not analyze photo.");
    return output;
  }
);
