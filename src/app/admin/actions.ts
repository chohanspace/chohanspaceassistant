'use server';

import { database } from '@/lib/firebase';
import { ref, remove } from 'firebase/database';
import { revalidatePath } from 'next/cache';

export async function deleteSubmission(submissionId: string) {
    if (!submissionId) {
        return { success: false, message: 'Invalid submission ID.' };
    }
    
    const submissionRef = ref(database, `submissions/${submissionId}`);
    
    try {
        await remove(submissionRef);
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error('Failed to delete submission from Firebase:', error);
        return { success: false, message: 'A server error occurred while deleting the submission.' };
    }
}
