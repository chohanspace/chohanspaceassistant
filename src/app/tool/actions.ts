'use server';

import { suggestContent } from '@/ai/flows/content-suggestion-tool';
import { generateMissionIdea as generateMissionIdeaFlow } from '@/ai/flows/mission-idea-generator';
import { answerTechnicalQuestion as answerTechnicalQuestionFlow } from '@/ai/flows/technical-manual-assistant';
import { generateCrisisComm as generateCrisisCommFlow } from '@/ai/flows/crisis-communicator';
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

const technicalQuestionInputSchema = z.object({
  document: z.string().min(10, "Document must be at least 10 characters."),
  question: z.string().min(5, "Question must be at least 5 characters."),
});

export async function answerTechnicalQuestion(input: z.infer<typeof technicalQuestionInputSchema>) {
    const parsedInput = technicalQuestionInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for technical question");
        return null;
    }

    try {
        const result = await answerTechnicalQuestionFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error answering technical question:", error);
        return null;
    }
}

const crisisCommInputSchema = z.object({
  missionName: z.string().min(3),
  anomaly: z.string().min(10),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
});


export async function generateCrisisComm(input: z.infer<typeof crisisCommInputSchema>) {
    const parsedInput = crisisCommInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for crisis communication");
        return null;
    }

    try {
        const result = await generateCrisisCommFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error generating crisis communication:", error);
        return null;
    }
}
