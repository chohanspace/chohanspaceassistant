import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { blogPosts } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12 animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">From the Logbook</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Insights, updates, and stories from the front lines of space exploration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Card key={post.slug} className="flex flex-col overflow-hidden">
            <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative h-48 w-full">
                    <Image src={post.image} alt={post.title} fill className="object-cover" data-ai-hint={post.dataAiHint} />
                </div>
            </Link>
            <CardHeader>
              <CardTitle>
                <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                </Link>
              </CardTitle>
              <CardDescription>{post.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               <p className="text-sm text-muted-foreground">By {post.author} on {new Date(post.date).toLocaleDateString()}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="link" className="p-0">
                <Link href={`/blog/${post.slug}`}>
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
