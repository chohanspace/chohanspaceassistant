'use server';

import { suggestContent } from '@/ai/flows/content-suggestion-tool';
import { z } from 'zod';

const inputSchema = z.string().min(1);

export async function generateSuggestions(projectDescription: string) {
    const parsedInput = inputSchema.safeParse(projectDescription);

    if (!parsedInput.success) {
        console.error("Invalid input for suggestions");
        return null;
    }

    try {
        const suggestions = await suggestContent({ projectDescription: parsedInput.data });
        return suggestions;
    } catch (error) {
        console.error("Error generating suggestions:", error);
        return null;
    }
}
