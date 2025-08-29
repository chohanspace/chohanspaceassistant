import { ContentSuggestionTool } from "@/components/ContentSuggestionTool";
import { MissionIdeaGenerator } from "@/components/MissionIdeaGenerator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lightbulb, Rocket } from "lucide-react";

export default function AiToolPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 animate-fadeIn">
      <div className="text-center mb-12">
        <div className="inline-block bg-primary text-primary-foreground p-4 rounded-full mb-4">
            <Lightbulb size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">AI-Powered Tools</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Leverage our custom AI models to spark creativity and assist with your aerospace projects.
        </p>
      </div>
      
      <Tabs defaultValue="content-suggester" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="content-suggester">
            <Lightbulb className="mr-2" /> Content Suggester
            </TabsTrigger>
          <TabsTrigger value="mission-generator">
            <Rocket className="mr-2" /> Mission Idea Generator
            </TabsTrigger>
        </TabsList>
        <TabsContent value="content-suggester" className="pt-6">
            <p className="text-center text-muted-foreground mb-6">
                Stuck on how to describe your project? Paste in your current description, and our AI will suggest related topics and keywords to help you expand on your ideas.
            </p>
            <ContentSuggestionTool />
        </TabsContent>
        <TabsContent value="mission-generator" className="pt-6">
            <p className="text-center text-muted-foreground mb-6">
                Need inspiration for a new space mission? Enter a few keywords (like "Mars, exploration, water") and let our AI generate a complete mission concept for you.
            </p>
            <MissionIdeaGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
