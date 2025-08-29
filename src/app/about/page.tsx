import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { teamMembers } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 animate-fadeIn">
      {/* Mission Section */}
      <section className="text-center mb-16 md:mb-24">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">About Chohan Space</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          We are pioneers, engineers, and dreamers united by a single purpose: to extend humanity's reach into the cosmos. Our mission is to develop innovative and sustainable technologies that make space accessible for science, exploration, and commerce.
        </p>
      </section>

      {/* Team Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Meet the Team</h2>
          <p className="text-muted-foreground mt-2">The brilliant minds behind our missions.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center">
              <CardHeader className="items-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.dataAiHint} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle>{member.name}</CardTitle>
                <p className="text-sm text-primary font-semibold">{member.role}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Core Values</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
                <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                <p className="text-muted-foreground">We constantly push the boundaries of what's possible, embracing new ideas and technologies.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold mb-2">Collaboration</h3>
                <p className="text-muted-foreground">We believe the greatest achievements in space are accomplished together, through global partnership.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                <p className="text-muted-foreground">We are committed to the long-term, responsible use of space for the benefit of all humanity.</p>
            </div>
        </div>
      </section>
    </div>
  );
}
