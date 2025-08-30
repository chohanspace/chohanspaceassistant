import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Satellite, Telescope, Bot, Lightbulb, Rocket, BookOpen, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AboutUsAI } from '@/components/AboutUsAI';

const aiFeatures = [
    { 
        href: '/tool/content-suggester', 
        label: 'Content Suggester',
        description: "Get help writing project descriptions and finding keywords.",
        icon: <Lightbulb />
    },
    { 
        href: '/tool/mission-generator', 
        label: 'Mission Idea Generator',
        description: "Brainstorm new space mission concepts from a few keywords.",
        icon: <Rocket />
    },
    {
        href: '/tool/technical-manual',
        label: 'Technical Manual Assistant',
        description: 'Ask questions about a technical document and get instant answers.',
        icon: <BookOpen />
    },
    {
        href: '/tool/crisis-communicator',
        label: 'Crisis Communicator',
        description: 'Generate public relations statements for mission anomalies.',
        icon: <AlertTriangle />
    }
];

export default function Home() {

  return (
    <div className="flex flex-col animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="https://picsum.photos/seed/galaxy/1920/1080"
          alt="A nebula in deep space"
          fill
          className="object-cover -z-10 brightness-50"
          data-ai-hint="galaxy nebula"
          priority
        />
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold font-headline mb-4 tracking-tight" style={{fontWeight: 1000}}>
            Pioneering Aerospace with Artificial Intelligence
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80 mb-8">
            Chohan Space builds intelligent systems that push the boundaries of exploration.
          </p>
          <Button asChild size="lg">
            <Link href="/projects">
              Explore Our AI Tools <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Us AI Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Need a Quick Intro?</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Ask our AI assistant to get a quick overview of what we do at Chohan Space.
            </p>
          </div>
          <AboutUsAI />
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">What We Do</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              From deep space probes to next-generation satellite networks, we build the future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <Satellite size={32} />
                </div>
                <CardTitle>Aerospace Engineering</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Designing and building robust spacecraft and systems for any mission profile.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <Telescope size={32} />
                </div>
                <CardTitle>Mission Operations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Providing end-to-end support for space missions, from launch to data analysis.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <Bot size={32} />
                </div>
                <CardTitle>AI &amp; Robotics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Developing autonomous systems and AI for exploration and on-orbit servicing.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Projects Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our AI Projects</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Explore our suite of intelligent tools designed to accelerate innovation in the aerospace industry.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {aiFeatures.map((feature) => (
                    <Link href={feature.href} key={feature.href}>
                        <Card className="h-full hover:border-primary transition-colors hover:shadow-lg">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-full">
                                    {feature.icon}
                                </div>
                                <div>
                                    <CardTitle>{feature.label}</CardTitle>
                                    <CardDescription>{feature.description}</CardDescription>
                                </div>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild>
                    <Link href="/projects">
                        View All AI Tools <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>
      
      {/* Chohan Space I/O Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
            Chohan Space I/O
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Experience our next-generation I/O optimized AI tools, designed for high-throughput data processing and creative generation.
          </p>
          <Button asChild size="lg">
            <Link href="/io">Explore I/O Features</Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Have a Vision?</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto mb-8">
            Let's collaborate to bring your next-generation space project to life.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Get in Touch
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
