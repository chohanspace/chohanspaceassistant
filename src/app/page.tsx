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
  );
}
