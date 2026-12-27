import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThreadList } from "./thread-list";

export function LibraryTabs() {
  return (
    <Tabs defaultValue="threads">
      <TabsList>
        <TabsTrigger value="threads">Threads</TabsTrigger>
        <TabsTrigger value="saved">Saved</TabsTrigger>
      </TabsList>
      <TabsContent value="threads">
        <ThreadList />
      </TabsContent>
      <TabsContent value="saved">
        <ThreadList />
      </TabsContent>
    </Tabs>
  );
}
