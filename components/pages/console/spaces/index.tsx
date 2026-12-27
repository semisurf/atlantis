"use client";

import { useState } from "react";
import { CreateSpaceDialog } from "./create-space-dialog";
import { SpaceCard, type Space } from "./space-card";

const initialSpaces: Space[] = [
  {
    id: "1",
    name: "Market research",
    description: "Competitor analysis and industry reports.",
    conversations: 12,
    sources: 8,
    agents: 2,
  },
  {
    id: "2",
    name: "Product ideas",
    description: "Notes and conversations on upcoming features.",
    conversations: 5,
    sources: 3,
    agents: 1,
  },
];

export function SpacesPage() {
  const [spaces, setSpaces] = useState(initialSpaces);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Spaces</h1>
        <CreateSpaceDialog
          onCreate={({ name, description }) =>
            setSpaces((prev) => [
              {
                id: crypto.randomUUID(),
                name,
                description,
                conversations: 0,
                sources: 0,
                agents: 0,
              },
              ...prev,
            ])
          }
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {spaces.map((space) => (
          <SpaceCard key={space.id} space={space} />
        ))}
      </div>
    </div>
  );
}
