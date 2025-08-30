import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AddBlogForm } from "./AddBlogForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AddBlogPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 animate-fadeIn">
        <div className="mb-8">
            <Button asChild variant="outline">
                <Link href="/admin" className="flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Admin
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Create a New Blog Post</CardTitle>
          <CardDescription>Fill out the details below to publish a new article to your blog.</CardDescription>
        </CardHeader>
        <CardContent>
          <AddBlogForm />
        </CardContent>
      </Card>
    </div>
  );
}
