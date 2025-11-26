'use server';

import { getForumAssistance, type ForumAssistanceInput, type ForumAssistanceOutput } from '@/ai/flows/forum-assistance';

export async function getSuggestions(input: ForumAssistanceInput): Promise<ForumAssistanceOutput | { error: string }> {
    try {
        const result = await getForumAssistance(input);
        return result;
    } catch (e) {
        console.error(e);
        return { error: 'Failed to get suggestions. Please try again.' };
    }
}
