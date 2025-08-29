'use server';

import { suggestContent } from '@/ai/flows/content-suggestion-tool';
import { generateMissionIdea as generateMissionIdeaFlow } from '@/ai/flows/mission-idea-generator';
import { z } from 'zod';

const suggestionInputSchema = z.string().min(1);

export async function generateSuggestions(projectDescription: string) {
    const parsedInput = suggestionInputSchema.safeParse(projectDescription);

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

const missionIdeaInputSchema = z.string().min(1);

export async function generateMissionIdea(keywords: string) {
    const parsedInput = missionIdeaInputSchema.safeParse(keywords);

    if(!parsedInput.success) {
        console.error("Invalid input for mission idea");
        return null;
    }

    try {
        const missionIdea = await generateMissionIdeaFlow({ keywords: parsedInput.data });
        return missionIdea;
    } catch (error) {
        console.error("Error generating mission idea:", error);
        return null;
    }
}
