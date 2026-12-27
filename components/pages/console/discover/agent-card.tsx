import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type Agent = {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
};

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{agent.name}</CardTitle>
        <CardDescription>{agent.description}</CardDescription>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {agent.capabilities.map((capability) => (
            <Badge key={capability} variant="outline">
              {capability}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardFooter>
        <Button size="sm">Use agent</Button>
      </CardFooter>
    </Card>
  );
}
