// src/lib/actions.ts
'use server';
import { suggestContent } from '@/ai/flows/content-suggestion';

export async function getSuggestions(query: string): Promise<string[]> {
  try {
    const result = await suggestContent({ query });
    return result.suggestions;
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return ['Sorry, I had trouble getting suggestions. Please try again.'];
  }
}
