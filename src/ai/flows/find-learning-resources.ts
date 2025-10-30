'use server';
/**
 * @fileOverview A flow for finding learning resources using an AI assistant.
 *
 * - findLearningResources - A function that finds learning resources based on a user query.
 * - FindLearningResourcesInput - The input type for the findLearningResources function.
 * - FindLearningResourcesOutput - The return type for the findLearningResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindLearningResourcesInputSchema = z.object({
  query: z.string().describe('The user\'s query for finding learning resources.'),
});
export type FindLearningResourcesInput = z.infer<typeof FindLearningResourcesInputSchema>;

const ResourceSchema = z.object({
    title: z.string().describe('The title of the learning resource.'),
    url: z.string().url().describe('The URL of the learning resource.'),
    description: z.string().describe('A brief description of the learning resource.'),
});

const FindLearningResourcesOutputSchema = z.object({
  resources: z.array(ResourceSchema).describe('A list of suggested learning resources.'),
});
export type FindLearningResourcesOutput = z.infer<typeof FindLearningResourcesOutputSchema>;

export async function findLearningResources(input: FindLearningResourcesInput): Promise<FindLearningResourcesOutput> {
  return findLearningResourcesFlow(input);
}

const findLearningResourcesPrompt = ai.definePrompt({
  name: 'findLearningResourcesPrompt',
  input: {schema: FindLearningResourcesInputSchema},
  output: {schema: FindLearningResourcesOutputSchema},
  prompt: `You are an expert at finding educational content on the web. A user is asking for learning resources about "{{query}}".

Please suggest a few (3-5) high-quality learning resources like articles, blog posts, videos, or tutorials. For each resource, provide a title, a URL, and a brief description.`,
});

const findLearningResourcesFlow = ai.defineFlow(
  {
    name: 'findLearningResourcesFlow',
    inputSchema: FindLearningResourcesInputSchema,
    outputSchema: FindLearningResourcesOutputSchema,
  },
  async (input) => {
    const {output} = await findLearningResourcesPrompt(input);
    return output!;
  }
);
