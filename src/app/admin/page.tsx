import { database } from '@/lib/firebase';
import { ref, get, query } from 'firebase/database';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AdminLogoutButton } from './AdminLogoutButton';
import { SubmissionList } from './SubmissionList';
import type { BlogPost } from '@/lib/data';
import BlogManagementList from './BlogManagementList';
import { AddNewPost } from './AddNewPost';
import { cookies } from 'next/headers';
import * as jose from 'jose';
import AdminLoginPage from './AdminLoginPage';

export type Submission = {
    name: string;
    email: string;
    message: string;
    id: string; // The key from Firebase
};

async function getSubmissions(): Promise<Submission[]> {
    const submissionsRef = ref(database, 'submissions');
    const dbQuery = query(submissionsRef);

    try {
        const snapshot = await get(dbQuery);
        if (snapshot.exists()) {
            const submissionsData = snapshot.val();
            if (typeof submissionsData === 'object' && submissionsData !== null) {
              return Object.entries(submissionsData).map(([key, value]) => ({
                  id: key,
                  ...(value as Omit<Submission, 'id'>)
              })).reverse();
            }
        }
        return [];
    } catch (error) {
        console.error("Error fetching submissions from Firebase:", error);
        return [];
    }
}

async function getBlogPosts(): Promise<BlogPost[]> {
    const postsRef = ref(database, 'blogPosts');
    const dbQuery = query(postsRef);

    try {
        const snapshot = await get(dbQuery);
        if (snapshot.exists()) {
            const postsData = snapshot.val();
             if (typeof postsData === 'object' && postsData !== null) {
              return Object.entries(postsData).map(([key, value]) => ({
                  ...(value as BlogPost),
                  id: key,
              })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            }
        }
        return [];
    } catch (error) {
        console.error("Error fetching blog posts from Firebase:", error);
        return [];
    }
}

async function verifyToken(token: string, secret: string) {
  try {
    const secretKey = new TextEncoder().encode(secret);
    await jose.jwtVerify(token, secretKey);
    return true;
  } catch (error) {
    return false;
  }
}

async function isAuthenticated() {
    const token = cookies().get('auth_token')?.value;
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret || !token) {
        return false;
    }
    return await verifyToken(token, jwtSecret);
}

export default async function AdminPage() {
    const isLoggedIn = await isAuthenticated();

    if (!isLoggedIn) {
        return <AdminLoginPage />;
    }

    const submissions = await getSubmissions();
    const posts = await getBlogPosts();

    return (
        <div className="container mx-auto px-4 py-12 animate-fadeIn">
             <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Admin Dashboard</h1>
                    <p className="text-lg text-muted-foreground">Manage your site content</p>
                </div>
                <AdminLogoutButton />
            </div>

            <div className="grid gap-12">
                <section>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Blog Posts</h2>
                        <AddNewPost />
                    </div>
                     <Card>
                        <CardHeader>
                            <CardTitle>Manage Blog Posts</CardTitle>
                            <CardDescription>
                                {posts.length > 0 ? `Showing ${posts.length} post(s).` : 'No blog posts yet.'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                           <BlogManagementList initialPosts={posts} />
                        </CardContent>
                    </Card>
                </section>
                <section>
                    <h2 className="text-2xl font-bold mb-6">Contact Form Submissions</h2>
                    <Card>
                        <CardHeader>
                            <CardTitle>Submissions</CardTitle>
                            <CardDescription>
                                {submissions.length > 0 ? `Showing ${submissions.length} message(s).` : 'No submissions yet.'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <SubmissionList initialSubmissions={submissions} />
                        </CardContent>
                    </Card>
                </section>
            </div>
        </div>
    );
}
