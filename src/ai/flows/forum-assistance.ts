'use server';
/**
 * @fileOverview Provides AI assistance for the online forum.
 * 
 * - getForumAssistance - A function that suggests resources and answers related to user questions.
 * - ForumAssistanceInput - The input type for the getForumAssistance function.
 * - ForumAssistanceOutput - The return type for the getForumAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ForumAssistanceInputSchema = z.object({
  question: z.string().describe('The question asked by the user in the forum.'),
});
export type ForumAssistanceInput = z.infer<typeof ForumAssistanceInputSchema>;

const ForumAssistanceOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggested resources and answers related to the question.'),
});
export type ForumAssistanceOutput = z.infer<typeof ForumAssistanceOutputSchema>;

export async function getForumAssistance(input: ForumAssistanceInput): Promise<ForumAssistanceOutput> {
  return forumAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'forumAssistancePrompt',
  input: {schema: ForumAssistanceInputSchema},
  output: {schema: ForumAssistanceOutputSchema},
  prompt: `You are an AI assistant providing support in a digital marketing forum.
  A user has asked the following question: {{{question}}}
  Suggest resources and answers that would be helpful to the user. Provide suggestions in a list format.
  The suggestions should be relevant and specific to digital marketing topics.
  `,
});

const forumAssistanceFlow = ai.defineFlow(
  {
    name: 'forumAssistanceFlow',
    inputSchema: ForumAssistanceInputSchema,
    outputSchema: ForumAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
