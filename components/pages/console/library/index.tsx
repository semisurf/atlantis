import { LibraryTabs } from "./library-tabs";

export function LibraryPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Library</h1>
      <LibraryTabs />
    </div>
  );
}
