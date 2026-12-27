import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type Story = {
  id: string;
  title: string;
  description: string;
  category: string;
};

export function StoryCard({ story }: { story: Story }) {
  return (
    <Card>
      <CardHeader>
        <Badge variant="secondary" className="w-fit">
          {story.category}
        </Badge>
        <CardTitle>{story.title}</CardTitle>
        <CardDescription>{story.description}</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant="outline" size="sm">
          Explore
        </Button>
      </CardFooter>
    </Card>
  );
}
