<<<<<<< HEAD
"use client";

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Loader, Contact } from 'lucide-react';
import { handleQuestion } from './actions';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const assistantResponse = await handleQuestion(currentInput);

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: assistantResponse,
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };
  
  useEffect(() => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        content: "Hello! I'm the Chohan Space assistant. How can I help you today?"
      }
    ]);
  }, []);

  return (
    <main className="flex h-full items-center justify-center p-4">
      <Card className="w-full max-w-2xl h-[90vh] flex flex-col shadow-2xl rounded-2xl">
        <CardHeader className="border-b">
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="h-7 w-7 text-primary" />
              </div>
              Chohan Space Assistant
            </CardTitle>
            <Button asChild variant="outline">
              <Link href="https://thechohan.space/contact" target="_blank">
                <Contact className="mr-2" /> Contact Us
              </Link>
            </Button>
          </div>
          <CardDescription>I can answer questions about our web development services and contact info.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-start gap-4 animate-in fade-in zoom-in-95",
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'assistant' && (
                    <Avatar className="h-9 w-9 border border-primary/50">
                      <AvatarFallback className="bg-primary/20">
                        <Bot className="h-5 w-5 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-xl p-3 text-sm shadow-md",
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border'
                    )}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="h-9 w-9 border">
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-4 justify-start animate-in fade-in zoom-in-95">
                  <Avatar className="h-9 w-9 border border-primary/50">
                      <AvatarFallback className="bg-primary/20">
                        <Bot className="h-5 w-5 text-primary" />
                      </AvatarFallback>
                  </Avatar>
                  <div className="max-w-[80%] rounded-xl p-3 text-sm shadow-md bg-card border">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0s'}}></span>
                      <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0.2s'}}></span>
                      <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{animationDelay: '0.4s'}}></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t bg-card/50">
          <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
            <Input
              type="text"
              placeholder="Ask about our web development services..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1 rounded-full"
              autoComplete="off"
            />
            <Button type="submit" size="icon" className="rounded-full" disabled={isLoading || !input.trim()}>
              {isLoading ? <Loader className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </main>
=======
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Code, PenTool, Cloud, Lightbulb, BookOpen, FileText } from 'lucide-react';
import Link from 'next/link';

const aiFeatures = [
    { 
        href: '/tool/content-suggester', 
        label: 'Content Suggester',
        description: "Get help writing project descriptions and finding keywords.",
        icon: <Lightbulb />
    },
    {
        href: '/tool/technical-manual',
        label: 'Technical Manual Assistant',
        description: 'Ask questions about a technical document and get instant answers.',
        icon: <BookOpen />
    },
    {
        href: '/tool/case-study-generator',
        label: 'Case Study Generator',
        description: 'Generate professional case studies for your web projects.',
        icon: <FileText />
    },
];

export default function Home() {

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center text-center text-white overflow-hidden bg-background dark:bg-black py-16">
        <div className="absolute inset-0 z-0">
          <ul className="circles">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
          </ul>
        </div>
        <div className="container mx-auto px-4 z-10 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-extrabold font-headline mb-4 tracking-tight text-foreground" style={{fontWeight: 1000}}>
            Building Exceptional Digital Experiences
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
            Chohan Space crafts intelligent, high-performance websites and applications that drive results.
          </p>
          <Button asChild size="lg">
            <Link href="/projects">
              Explore Our AI Tools <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 md:py-24 scroll-animate" style={{ animationDelay: '0.2s' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">What We Do</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              From sleek marketing sites to complex web applications, we build solutions for the modern web.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <Code size={32} />
                </div>
                <CardTitle>Web Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Crafting robust, scalable, and secure web applications tailored to your needs.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <PenTool size={32} />
                </div>
                <CardTitle>UI/UX Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Designing intuitive and beautiful user interfaces that captivate your audience.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                  <Cloud size={32} />
                </div>
                <CardTitle>Cloud Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Leveraging cloud infrastructure to deliver reliable and scalable applications.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Projects Section */}
      <section className="py-16 md:py-24 bg-background scroll-animate" style={{ animationDelay: '0.4s' }}>
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our AI-Powered Tools</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Explore our suite of intelligent tools designed to accelerate your web development workflow.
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
      <section className="py-16 md:py-24 bg-white dark:bg-black scroll-animate" style={{ animationDelay: '0.6s' }}>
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
      <section className="py-16 md:py-24 bg-background scroll-animate" style={{ animationDelay: '0.8s' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Have a Project?</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto mb-8">
            Let's collaborate to bring your next digital product to life.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Get in Touch
            </Link>
          </Button>
        </div>
      </section>
    </div>
>>>>>>> 7a430aada217bc1bdbd0f710f4327a6a799e2203
  );
}
