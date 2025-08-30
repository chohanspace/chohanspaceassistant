'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

type Submission = {
    name: string;
    email: string;
    message: string;
    id: string;
};

const submissionsPath = path.join(process.cwd(), 'data', 'submissions.json');

async function getSubmissions(): Promise<Submission[]> {
    try {
        const data = await fs.readFile(submissionsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.warn('Could not read submissions file, returning empty array.');
        return [];
    }
}

async function saveSubmissions(submissions: Submission[]) {
    await fs.writeFile(submissionsPath, JSON.stringify(submissions, null, 2));
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
    return error instanceof Error;
}

export async function deleteSubmission(submissionId: string) {
    try {
        const submissions = await getSubmissions();
        const updatedSubmissions = submissions.filter(s => s.id !== submissionId);
        
        if (submissions.length === updatedSubmissions.length) {
            return { success: false, message: 'Submission not found.' };
        }
        
        await saveSubmissions(updatedSubmissions);
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete submission:', error);
        return { success: false, message: 'A server error occurred.' };
    }
}
