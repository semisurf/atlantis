import { Bot, FileText, MessageSquare } from "lucide-react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type Space = {
  id: string;
  name: string;
  description?: string;
  conversations: number;
  sources: number;
  agents: number;
};

export function SpaceCard({ space }: { space: Space }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{space.name}</CardTitle>
        {space.description ? (
          <CardDescription>{space.description}</CardDescription>
        ) : null}
      </CardHeader>
      <CardFooter className="gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <MessageSquare className="size-4" />
          {space.conversations}
        </span>
        <span className="flex items-center gap-1">
          <FileText className="size-4" />
          {space.sources}
        </span>
        <span className="flex items-center gap-1">
          <Bot className="size-4" />
          {space.agents}
        </span>
      </CardFooter>
    </Card>
  );
}
