
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Lock, Loader2, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { database } from '@/lib/firebase';
import { ref, get, query } from 'firebase/database';
import { SubmissionList } from './SubmissionList';
import type { BlogPost } from '@/lib/data';
import BlogManagementList from './BlogManagementList';
import { AddNewPost } from './AddNewPost';

export type Submission = {
    name: string;
    email: string;
    message: string;
    id: string;
};

function AdminLoginPage({ onLoginSuccess }: { onLoginSuccess: () => void }) {
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            if (res.ok) {
                onLoginSuccess();
            } else {
                toast({
                    title: 'Login Failed',
                    description: 'Invalid password. Please try again.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
             toast({
                title: 'Error',
                description: 'An unexpected error occurred during login.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] animate-fadeIn">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                        <Lock size={32} />
                    </div>
                    <CardTitle>Admin Access</CardTitle>
                    <CardDescription>Please enter the admin password to continue.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                             {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Authenticating...
                                </>
                                ) : (
                                "Unlock"
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

function AdminLogoutButton({ onLogout }: { onLogout: () => void }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    onLogout();
    router.refresh();
  };

  return (
    <Button variant="ghost" size="sm" onClick={handleLogout}>
      <LogOut className="mr-2 h-4 w-4" />
      Logout
    </Button>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    async function getSubmissions(): Promise<Submission[]> {
        const submissionsRef = ref(database, 'submissions');
        const dbQuery = query(submissionsRef);
        try {
            const snapshot = await get(dbQuery);
            if (snapshot.exists()) {
                const submissionsData = snapshot.val();
                return Object.entries(submissionsData).map(([key, value]) => ({
                    id: key,
                    ...(value as Omit<Submission, 'id'>)
                })).reverse();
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
                return Object.entries(postsData).map(([key, value]) => ({
                    ...(value as BlogPost),
                    id: key,
                })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            }
            return [];
        } catch (error) {
            console.error("Error fetching blog posts from Firebase:", error);
            return [];
        }
    }


    const fetchData = async () => {
        setIsLoading(true);
        const [submissionsData, postsData] = await Promise.all([getSubmissions(), getBlogPosts()]);
        setSubmissions(submissionsData);
        setPosts(postsData);
        setIsLoading(false);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container mx-auto px-4 py-12 animate-fadeIn">
             <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Admin Dashboard</h1>
                    <p className="text-lg text-muted-foreground">Manage your site content</p>
                </div>
                <AdminLogoutButton onLogout={onLogout} />
            </div>

            {isLoading ? (
                 <div className="flex items-center justify-center min-h-[300px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <div className="grid gap-12">
                    <section>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Blog Posts</h2>
                            <AddNewPost onPostCreated={fetchData} />
                        </div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Manage Blog Posts</CardTitle>
                                <CardDescription>
                                    {posts.length > 0 ? `Showing ${posts.length} post(s).` : 'No blog posts yet.'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <BlogManagementList initialPosts={posts} onPostDeleted={fetchData} />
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
            )}
        </div>
    );
}

export default function AdminPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await fetch('/api/auth-check');
                if (res.ok) {
                    const { authenticated } = await res.json();
                    if (authenticated) {
                        setIsLoggedIn(true);
                    }
                }
            } catch (error) {
                console.error("Auth check failed:", error);
            } finally {
                setIsCheckingAuth(false);
            }
        }
        checkAuth();
    }, []);
    
    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
    }

    if (isCheckingAuth) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!isLoggedIn) {
        return <AdminLoginPage onLoginSuccess={handleLoginSuccess} />;
    }

    return <AdminDashboard onLogout={() => setIsLoggedIn(false)} />;
}
