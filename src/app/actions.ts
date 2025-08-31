'use server';

import { answerWebsiteQuestion } from '@/ai/flows/answer-website-questions';

export async function handleQuestion(question: string): Promise<string> {
    if (!question || typeof question !== 'string') {
        return "I'm sorry, but I received an invalid question. Please try rephrasing.";
    }
    
    try {
        const result = await answerWebsiteQuestion({ question });
        return result.answer;
    } catch (e) {
        console.error(e);
        return "I'm sorry, but I'm having trouble connecting right now. Please try again in a moment.";
    }
}
