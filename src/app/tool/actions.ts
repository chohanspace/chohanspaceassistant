'use server';

import { suggestContent, type SuggestContentInput } from '@/ai/flows/content-suggestion-tool';
import { generateMissionIdea as generateMissionIdeaFlow, type MissionIdeaInput } from '@/ai/flows/mission-idea-generator';
import { answerTechnicalQuestion as answerTechnicalQuestionFlow, type TechnicalQuestionInput } from '@/ai/flows/technical-manual-assistant';
import { generateCrisisComm as generateCrisisCommFlow, type CrisisCommInput } from '@/ai/flows/crisis-communicator';
import { generateStory as generateStoryFlow, type StoryInput } from '@/ai/flows/story-writer-flow';
import { answerAboutUs as answerAboutUsFlow, type AboutUsInput } from '@/ai/flows/about-us-ai';
import { generateCaseStudy as generateCaseStudyFlow, type CaseStudyInput } from '@/ai/flows/case-study-generator';
import { predictLaunchSuccess as predictLaunchSuccessFlow, type LaunchSuccessInput } from '@/ai/flows/launch-success-predictor';
import { z } from 'zod';

const suggestionInputSchema = z.object({
    projectDescription: z.string().min(1),
});

export async function generateSuggestions(input: SuggestContentInput) {
    const parsedInput = suggestionInputSchema.safeParse(input);

    if (!parsedInput.success) {
        console.error("Invalid input for suggestions", parsedInput.error);
        return null;
    }

    try {
        const suggestions = await suggestContent(parsedInput.data);
        return suggestions;
    } catch (error) {
        console.error("Error generating suggestions:", error);
        return null;
    }
}

const missionIdeaInputSchema = z.object({
    keywords: z.string().min(1),
});

export async function generateMissionIdea(input: MissionIdeaInput) {
    const parsedInput = missionIdeaInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for mission idea", parsedInput.error);
        return null;
    }

    try {
        const missionIdea = await generateMissionIdeaFlow(parsedInput.data);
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

export async function answerTechnicalQuestion(input: TechnicalQuestionInput) {
    const parsedInput = technicalQuestionInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for technical question", parsedInput.error);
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


export async function generateCrisisComm(input: CrisisCommInput) {
    const parsedInput = crisisCommInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for crisis communication", parsedInput.error);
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

const storyInputSchema = z.object({
    prompt: z.string().min(10),
});

export async function generateStory(input: StoryInput) {
    const parsedInput = storyInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for story generation", parsedInput.error);
        return null;
    }

    try {
        const result = await generateStoryFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error generating story:", error);
        return null;
    }
}

const aboutUsInputSchema = z.object({
    question: z.string().min(1),
});

export async function answerAboutUs(input: AboutUsInput) {
    const parsedInput = aboutUsInputSchema.safeParse(input);

    if (!parsedInput.success) {
        console.error("Invalid input for about us AI", parsedInput.error);
        return null;
    }

    try {
        const result = await answerAboutUsFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error answering about us question:", error);
        return null;
    }
}

const caseStudyInputSchema = z.object({
    projectName: z.string().min(3),
    projectGoals: z.string().min(10),
    technologiesUsed: z.string().min(3),
    outcome: z.string().min(10),
});

export async function generateCaseStudy(input: CaseStudyInput) {
    const parsedInput = caseStudyInputSchema.safeParse(input);

    if(!parsedInput.success) {
        console.error("Invalid input for case study generation", parsedInput.error);
        return null;
    }

    try {
        const result = await generateCaseStudyFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error generating case study:", error);
        return null;
    }
}

const launchSuccessInputSchema = z.object({
    weather: z.enum(['Clear', 'Light Clouds', 'Heavy Clouds', 'Rain', 'Thunderstorms']),
    rocketType: z.enum(['Falcon 9', 'Atlas V', 'Astra', 'Electron', 'New Glenn']),
    payloadWeight: z.number().min(100).max(50000),
});

export async function predictLaunchSuccess(input: LaunchSuccessInput) {
    const parsedInput = launchSuccessInputSchema.safeParse(input);

    if (!parsedInput.success) {
        console.error("Invalid input for launch success prediction", parsedInput.error);
        return null;
    }

    try {
        const result = await predictLaunchSuccessFlow(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error predicting launch success:", error);
        return null;
    }
}
