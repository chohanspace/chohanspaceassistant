'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { answerAboutUs } from '@/app/tool/actions';
import { Loader2, Wand2, Info } from 'lucide-react';
import type { AboutUsOutput } from '@/ai/flows/about-us-ai';

const questions = [
  'What is Chohan Space?',
  'What are the main services of Chohan Space?',
  'What are some of the AI tools Chohan Space provides?',
  'What is Chohan Space I/O?',
];

export function AboutUsAI() {
  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [answer, setAnswer] = useState<AboutUsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    if (!selectedQuestion) {
      setError('Please select a question.');
      return;
    }

    setIsLoading(true);
    setAnswer(null);
    setError(null);

    try {
      const result = await answerAboutUs({ question: selectedQuestion });
      if (result) {
        setAnswer(result);
      } else {
        setError('Sorry, we couldn\'t get an answer at this time. Please try again later.');
      }
    } catch (e) {
      setError('An unexpected error occurred. Please check the console for more details.');
      console.error(e);
    }

    setIsLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select onValueChange={setSelectedQuestion} value={selectedQuestion}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a question to ask our AI..." />
              </SelectTrigger>
              <SelectContent>
                {questions.map((q) => (
                  <SelectItem key={q} value={q}>
                    {q}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleSubmit} disabled={isLoading || !selectedQuestion} className="sm:w-auto w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Asking...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Get Answer
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Our AI is formulating an answer...</p>
        </div>
      )}

      {error && (
        <Card className="mt-8 border-destructive bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {answer && (
        <Card className="mt-8 animate-fadeIn">
          <CardHeader>
            <CardTitle className="flex items-center text-accent">
              <Info className="mr-2 h-6 w-6" /> AI Response
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{answer.answer}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
