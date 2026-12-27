import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AgentCard, type Agent } from "./agent-card";
import { StoryCard, type Story } from "./story-card";

const stories: Story[] = [];

const topics: Story[] = [];

const websites: Story[] = [];

const agents: Agent[] = [];

const storyTabs = [
  { value: "stories", label: "Stories", items: stories },
  { value: "topics", label: "Research topics", items: topics },
  { value: "websites", label: "Agentic websites", items: websites },
];

const empty = <p className="text-sm text-muted-foreground">Nothing to show yet.</p>;

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

export function DiscoverTabs() {
  return (
    <Tabs defaultValue="stories" className="gap-4">
      <TabsList className="max-w-full overflow-x-auto">
        {storyTabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
        <TabsTrigger value="agents">Agents</TabsTrigger>
      </TabsList>
      {storyTabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.items.length === 0 ? (
            empty
          ) : (
            <div className={grid}>
              {tab.items.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          )}
        </TabsContent>
      ))}
      <TabsContent value="agents">
        {agents.length === 0 ? (
          empty
        ) : (
          <div className={grid}>
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
