'use server';

/**
 * @fileOverview Provides AI-generated hashtag suggestions for video uploads.
 *
 * - suggestHashtags - A function that takes a video description and returns a list of suggested hashtags.
 * - SuggestHashtagsInput - The input type for the suggestHashtags function.
 * - SuggestHashtagsOutput - The return type for the suggestHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHashtagsInputSchema = z.object({
  videoDescription: z
    .string()
    .describe('A description of the video for which hashtags are suggested.'),
});
export type SuggestHashtagsInput = z.infer<typeof SuggestHashtagsInputSchema>;

const SuggestHashtagsOutputSchema = z.object({
  suggestedHashtags: z
    .array(z.string())
    .describe('An array of suggested hashtags for the video.'),
});
export type SuggestHashtagsOutput = z.infer<typeof SuggestHashtagsOutputSchema>;

export async function suggestHashtags(input: SuggestHashtagsInput): Promise<SuggestHashtagsOutput> {
  return suggestHashtagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestHashtagsPrompt',
  input: {schema: SuggestHashtagsInputSchema},
  output: {schema: SuggestHashtagsOutputSchema},
  prompt: `You are an expert in social media hashtag generation.

  Given the following video description, generate a list of relevant hashtags to maximize discoverability.
  The hashtags should be trending, relevant to the content, and not too generic.
  Return the hashtags as a JSON array of strings.

  Video Description: {{{videoDescription}}}
  `,
});

const suggestHashtagsFlow = ai.defineFlow(
  {
    name: 'suggestHashtagsFlow',
    inputSchema: SuggestHashtagsInputSchema,
    outputSchema: SuggestHashtagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
