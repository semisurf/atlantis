import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AgentCard } from "./agent-card";
import { StoryCard } from "./story-card";

export function DiscoverTabs() {
  return (
    <Tabs defaultValue="stories">
      <TabsList>
        <TabsTrigger value="stories">Stories</TabsTrigger>
        <TabsTrigger value="agents">Agents</TabsTrigger>
      </TabsList>
      <TabsContent value="stories" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StoryCard title="Sample story" description="A placeholder story." />
      </TabsContent>
      <TabsContent value="agents" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AgentCard name="Sample agent" description="A placeholder agent." />
      </TabsContent>
    </Tabs>
  );
}
