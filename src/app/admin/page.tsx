import { promises as fs } from 'fs';
import path from 'path';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AdminLogin } from './AdminLogin';

type Submission = {
    name: string;
    email: string;
    message: string;
};

async function getSubmissions(): Promise<Submission[]> {
    const submissionsPath = path.join(process.cwd(), 'data', 'submissions.json');
    try {
        const data = await fs.readFile(submissionsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.warn('Could not read submissions file, returning empty array.');
        return [];
    }
}

export default async function AdminPage({ searchParams }: { searchParams: { key: string } }) {
    const accessKey = searchParams.key;

    if (accessKey !== process.env.ACCESS_KEY) {
        return <AdminLogin />;
    }

    const submissions = await getSubmissions();

    return (
        <div className="container mx-auto px-4 py-12 animate-fadeIn">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Admin Dashboard</h1>
                <p className="text-lg text-muted-foreground">Contact Form Submissions</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Submissions</CardTitle>
                    <CardDescription>
                        {submissions.length > 0 ? `Showing ${submissions.length} message(s).` : 'No submissions yet.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {submissions.length > 0 ? (
                        <div className="space-y-6">
                            {submissions.map((submission, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{submission.name}</p>
                                            <a href={`mailto:${submission.email}`} className="text-sm text-primary hover:underline">
                                                {submission.email}
                                            </a>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-muted-foreground">{submission.message}</p>
                                    {index < submissions.length - 1 && <Separator className="mt-6" />}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>When users submit the contact form, their messages will appear here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
