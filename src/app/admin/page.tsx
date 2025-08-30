import { promises as fs } from 'fs';
import path from 'path';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AdminLogoutButton } from './AdminLogoutButton';
import { SubmissionList } from './SubmissionList';


export type Submission = {
    name: string;
    email: string;
    message: string;
    // Adding an identifier to help with deletion
    id: string; 
};

async function getSubmissions(): Promise<Submission[]> {
    const submissionsPath = path.join(process.cwd(), 'data', 'submissions.json');
    try {
        const data = await fs.readFile(submissionsPath, 'utf8');
        const submissions = JSON.parse(data);
        // Ensure each submission has a unique ID, for older submissions without one.
        return submissions.map((sub: Omit<Submission, 'id'>, index: number) => ({
            ...sub,
            id: `${Date.now()}-${index}` // A simple way to create a semi-unique ID
        }));
    } catch (error) {
        console.warn('Could not read submissions file, returning empty array.');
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
