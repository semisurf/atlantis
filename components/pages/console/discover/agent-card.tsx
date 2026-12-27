import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AgentCard({
  name,
  description,
}: {
  name: string;
  description?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
    </Card>
  );
}
