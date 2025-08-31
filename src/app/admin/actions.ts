'use server';

import { database } from '@/lib/firebase';
import { ref, remove, set, push } from 'firebase/database';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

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

const blogPostSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  summary: z.string().min(10, "Summary must be at least 10 characters."),
  content: z.string().min(50, "Content must be at least 50 characters."),
  author: z.string().min(3, "Author name must be at least 3 characters."),
  image: z.string().url("Please enter a valid image URL."),
  dataAiHint: z.string().optional(),
});

function slugify(text: string) {
    return text.toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
}

export async function createBlogPost(prevState: { success: boolean; message: string; }, formData: FormData) {
    const data = Object.fromEntries(formData.entries());
    const parsed = blogPostSchema.safeParse(data);

    if (!parsed.success) {
        const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
        return { success: false, message: `Invalid form data: ${errorMessages}` };
    }

    const blogData = parsed.data;
    const slug = slugify(blogData.title);

    const newPostRef = push(ref(database, 'blogPosts'));
    
    const newPost = {
        ...blogData,
        id: newPostRef.key,
        slug,
        date: new Date().toISOString(),
    };

    try {
        await set(newPostRef, newPost);
        revalidatePath('/blog');
        revalidatePath(`/blog/${slug}`);
        revalidatePath('/admin');
        return { success: true, message: 'Blog post created successfully!' };
    } catch (error) {
        console.error("Error creating blog post:", error);
        return { success: false, message: 'A server error occurred.' };
    }
}

export async function deleteBlogPost(postId: string) {
    if (!postId) {
        return { success: false, message: 'Invalid post ID.' };
    }
    
    const postRef = ref(database, `blogPosts/${postId}`);
    
    try {
        await remove(postRef);
        revalidatePath('/admin');
        revalidatePath('/blog');
        return { success: true, message: 'Blog post deleted.' };
    } catch (error) {
        console.error('Failed to delete blog post from Firebase:', error);
        return { success: false, message: 'A server error occurred while deleting the post.' };
    }
}
