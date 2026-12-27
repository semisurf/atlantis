import { CreateSpaceDialog } from "./create-space-dialog";
import { SpaceCard } from "./space-card";

export function SpacesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Spaces</h1>
        <CreateSpaceDialog />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SpaceCard name="Sample space" description="A placeholder space." />
      </div>
    </div>
  );
}
