
'use server';

import { database } from '@/lib/firebase';
import { ref, remove, set, push, update } from 'firebase/database';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { BlogPost } from '@/lib/data';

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

    const postsRef = ref(database, 'blogPosts');
    const newPostRef = push(postsRef);
    const newPostKey = newPostRef.key;

    if (!newPostKey) {
        return { success: false, message: 'Could not generate a unique key for the new post.' };
    }

    const newPost: Omit<BlogPost, 'id'> = {
        ...blogData,
        slug,
        date: new Date().toISOString(),
    };

    try {
        // First, set the data without the ID
        await set(newPostRef, newPost);
        // Then, update the newly created post to include its own key as the ID
        await update(newPostRef, { id: newPostKey });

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
    
    // To delete a post, we need its key. The post object itself should contain its key as 'id'.
    // However, the Realtime Database structure is a flat list under 'blogPosts'.
    // The key of the post IS the postId.
    const postRef = ref(database, `blogPosts/${postId}`);
    
    try {
        await remove(postRef);
        revalidatePath('/admin');
        revalidatePath('/blog');
        // We can't revalidate the specific slug page easily after deletion without fetching the slug first,
        // but revalidating the list pages is most important.
        return { success: true, message: 'Blog post deleted.' };
    } catch (error) {
        console.error('Failed to delete blog post from Firebase:', error);
        return { success: false, message: 'A server error occurred while deleting the post.' };
    }
}
