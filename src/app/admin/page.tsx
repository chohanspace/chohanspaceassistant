import { database } from '@/lib/firebase';
import { ref, get, query, orderByChild } from 'firebase/database';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AdminLogoutButton } from './AdminLogoutButton';
import { SubmissionList } from './SubmissionList';


export type Submission = {
    name: string;
    email: string;
    message: string;
    id: string; // The key from Firebase
};

async function getSubmissions(): Promise<Submission[]> {
    const submissionsRef = ref(database, 'submissions');
    const dbQuery = query(submissionsRef); // you can add ordering like orderByChild('timestamp') if you add timestamps

    try {
        const snapshot = await get(dbQuery);
        if (snapshot.exists()) {
            const submissionsData = snapshot.val();
            if (typeof submissionsData === 'object' && submissionsData !== null) {
              // Firebase returns an object, so we convert it to an array
              return Object.entries(submissionsData).map(([key, value]) => ({
                  id: key,
                  ...(value as Omit<Submission, 'id'>)
              })).reverse(); // Show newest first
            }
        }
        return [];
    } catch (error) {
        console.error("Error fetching submissions from Firebase:", error);
        return [];
    }
}

export default async function AdminPage() {
    const submissions = await getSubmissions();

    return (
        <div className="container mx-auto px-4 py-12 animate-fadeIn">
             <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Admin Dashboard</h1>
                    <p className="text-lg text-muted-foreground">Contact Form Submissions</p>
                </div>
                <AdminLogoutButton />
            </div>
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
        </div>
    );
}
