import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AgentCard, type Agent } from "./agent-card";
import { StoryCard, type Story } from "./story-card";

const stories: Story[] = [
  { id: "s1", title: "Open models close the gap", description: "How open-weight models compare with frontier systems.", category: "Trending" },
  { id: "s2", title: "AI in drug discovery", description: "Recent breakthroughs in protein design.", category: "Science" },
  { id: "s3", title: "Chips for inference", description: "New hardware aimed at cheaper, faster inference.", category: "Tech" },
];

const topics: Story[] = [
  { id: "t1", title: "Retrieval-augmented generation", description: "Techniques for grounding answers in your data.", category: "Research topic" },
  { id: "t2", title: "Agent evaluation", description: "Measuring reliability of multi-step agents.", category: "Research topic" },
];

const websites: Story[] = [
  { id: "w1", title: "Agent-ready documentation", description: "Sites that expose structured data to agents.", category: "Agentic web" },
  { id: "w2", title: "Machine-readable storefronts", description: "Shops that agents can browse and compare.", category: "Agentic web" },
];

const agents: Agent[] = [
  { id: "a1", name: "Researcher", description: "Breaks a question into steps and writes a cited report.", capabilities: ["Web", "Citations", "Reports"] },
  { id: "a2", name: "Analyst", description: "Reads spreadsheets and explains the trends.", capabilities: ["Data", "Charts"] },
  { id: "a3", name: "Navigator", description: "Explores websites to complete tasks for you.", capabilities: ["Browsing", "Forms"] },
];

const storyTabs = [
  { value: "stories", label: "Stories", items: stories },
  { value: "topics", label: "Research topics", items: topics },
  { value: "websites", label: "Agentic websites", items: websites },
];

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
        <TabsContent key={tab.value} value={tab.value} className={grid}>
          {tab.items.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </TabsContent>
      ))}
      <TabsContent value="agents" className={grid}>
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </TabsContent>
    </Tabs>
  );
}
