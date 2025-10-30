'use server';
/**
 * @fileOverview AI-powered summarization of learning resources.
 * 
 * - summarizeLearningResource - A function that summarizes a learning resource.
 * - SummarizeLearningResourceInput - The input type for the summarizeLearningResource function.
 * - SummarizeLearningResourceOutput - The return type for the summarizeLearningResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLearningResourceInputSchema = z.object({
  url: z.string().url().describe('The URL of the learning resource to summarize.'),
});
export type SummarizeLearningResourceInput = z.infer<typeof SummarizeLearningResourceInputSchema>;

const SummarizeLearningResourceOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the learning resource.'),
  progress: z.string().describe('Progress indicator of the summarization task.'),
});
export type SummarizeLearningResourceOutput = z.infer<typeof SummarizeLearningResourceOutputSchema>;

export async function summarizeLearningResource(input: SummarizeLearningResourceInput): Promise<SummarizeLearningResourceOutput> {
  return summarizeLearningResourceFlow(input);
}

const summarizeLearningResourcePrompt = ai.definePrompt({
  name: 'summarizeLearningResourcePrompt',
  input: {schema: SummarizeLearningResourceInputSchema},
  output: {schema: SummarizeLearningResourceOutputSchema},
  prompt: `You are an AI expert in content summarization. Please summarize the content of the following learning resource URL into key bullet points:\n\nURL: {{{url}}}\n\nSummary:`,  
});

const summarizeLearningResourceFlow = ai.defineFlow(
  {
    name: 'summarizeLearningResourceFlow',
    inputSchema: SummarizeLearningResourceInputSchema,
    outputSchema: SummarizeLearningResourceOutputSchema,
  },
  async input => {
    const {output} = await summarizeLearningResourcePrompt(input);
    return {
      ...output!,
      progress: 'Learning resource summarization is now complete.',
    };
  }
);
