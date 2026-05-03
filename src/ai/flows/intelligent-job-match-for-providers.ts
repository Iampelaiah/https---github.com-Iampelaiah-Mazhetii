'use server';
/**
 * @fileOverview This file implements a Genkit flow for intelligently matching service providers with job requests.
 *
 * - intelligentJobMatchForProviders - A function that handles the job matching process.
 * - IntelligentJobMatchInput - The input type for the intelligentJobMatchForProviders function.
 * - IntelligentJobMatchOutput - The return type for the intelligentJobMatchForProviders function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProviderProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the service provider.'),
  skills: z.array(z.string()).describe('List of skills the provider possesses (e.g., "Plumbing", "Electrical", "Carpentry").'),
  availability: z.string().describe('Provider\'s availability (e.g., "Full-time", "Weekends only", "Evenings").'),
  preferredServiceArea: z.string().describe('Preferred geographic area for work (e.g., "Downtown Anytown", "5 miles radius from X coord").'),
  rating: z.number().optional().describe('Average rating of the provider.'),
  numberOfReviews: z.number().optional().describe('Number of reviews for the provider.'),
});

const JobRequestSchema = z.object({
  id: z.string().describe('Unique identifier for the job request.'),
  title: z.string().describe('Short title of the job request.'),
  description: z.string().describe('Detailed description of the job request.'),
  requiredSkills: z.array(z.string()).describe('Skills required for the job (e.g., "Plumbing", "Pipe Fitting").'),
  location: z.string().describe('Location of the job (e.g., "123 Main St, Anytown").'),
  urgency: z.string().optional().describe('How urgent the job is (e.g., "Immediate", "Within a week").'),
  budget: z.string().optional().describe('Budget for the job (e.g., "$100-$200", "Negotiable").'),
});

const IntelligentJobMatchInputSchema = z.object({
  providerProfile: ProviderProfileSchema,
  jobRequests: z.array(JobRequestSchema),
});
export type IntelligentJobMatchInput = z.infer<typeof IntelligentJobMatchInputSchema>;

const MatchedJobSchema = z.object({
  jobId: z.string().describe('Unique identifier of the job request.'),
  matchScore: z.number().min(0).max(100).describe('A score from 0 to 100 indicating how well the job matches the provider\'s profile, where 100 is a perfect match.'),
  matchReason: z.string().describe('A detailed explanation of why this job is a good match for the provider, highlighting aligned skills, availability, and location.'),
});

const IntelligentJobMatchOutputSchema = z.object({
  matchedJobs: z.array(MatchedJobSchema).describe('List of job requests matched with the provider, ordered by matchScore descending.'),
});
export type IntelligentJobMatchOutput = z.infer<typeof IntelligentJobMatchOutputSchema>;

export async function intelligentJobMatchForProviders(input: IntelligentJobMatchInput): Promise<IntelligentJobMatchOutput> {
  return intelligentJobMatchForProvidersFlow(input);
}

const intelligentJobMatchPrompt = ai.definePrompt({
  name: 'intelligentJobMatchPrompt',
  input: { schema: IntelligentJobMatchInputSchema },
  output: { schema: IntelligentJobMatchOutputSchema },
  prompt: `You are an expert job matching assistant for service providers.
Your goal is to intelligently match a given service provider with a list of job requests based on the provider's skills, availability, and preferred service area.

Here is the service provider's profile:
Provider ID: {{{providerProfile.id}}}
Skills: {{#each providerProfile.skills}}
- {{{this}}}
{{/each}}
Availability: {{{providerProfile.availability}}}
Preferred Service Area: {{{providerProfile.preferredServiceArea}}}
{{#if providerProfile.rating}}Rating: {{{providerProfile.rating}}} ({{providerProfile.numberOfReviews}} reviews){{/if}}

Here are the job requests to evaluate:
{{#each jobRequests}}
---
Job ID: {{{this.id}}}
Title: {{{this.title}}}
Description: {{{this.description}}}
Required Skills: {{#each this.requiredSkills}}
- {{{this}}}
{{/each}}
Location: {{{this.location}}}
{{#if this.urgency}}Urgency: {{{this.urgency}}}{{/if}}
{{#if this.budget}}Budget: {{{this.budget}}}{{/if}}
---
{{/each}}

For each job request, you MUST evaluate its compatibility with the provider's profile.
You MUST assign a 'matchScore' from 0 (no match) to 100 (perfect match), and provide a concise 'matchReason' explaining your score, focusing on how skills, availability, and location align or mismatch.
If there is no discernible match (score is 0), do not include that job in the output.
The output MUST be a JSON object with a single field 'matchedJobs', which is an array of objects, sorted by 'matchScore' in descending order.

Example output structure:
{
  "matchedJobs": [
    {
      "jobId": "job123",
      "matchScore": 95,
      "matchReason": "Excellent match: Provider has all required plumbing skills, is available full-time, and the job location is within their preferred service area."
    },
    {
      "jobId": "job456",
      "matchScore": 70,
      "matchReason": "Good match: Provider has most required electrical skills, but the job location is at the edge of their service area."
    }
  ]
}
`,
});

const intelligentJobMatchForProvidersFlow = ai.defineFlow(
  {
    name: 'intelligentJobMatchForProvidersFlow',
    inputSchema: IntelligentJobMatchInputSchema,
    outputSchema: IntelligentJobMatchOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentJobMatchPrompt(input);
    if (!output) {
      throw new Error('No output received from the job matching prompt.');
    }
    // Ensure jobs are sorted by matchScore in descending order, as requested in the prompt.
    output.matchedJobs.sort((a, b) => b.matchScore - a.matchScore);
    return output;
  }
);
