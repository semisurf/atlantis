"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThreadList, type Thread } from "./thread-list";

const initialThreads: Thread[] = [
  { id: "1", title: "How do solid-state batteries work?", date: "Today", kind: "thread" },
  { id: "2", title: "Best practices for RAG pipelines", date: "Yesterday", kind: "thread" },
  { id: "3", title: "State of open-source LLMs 2025", date: "Last week", kind: "research" },
  { id: "4", title: "Next.js caching guide", date: "Last month", kind: "bookmark" },
];

const tabs = [
  { value: "threads", label: "Threads", kind: "thread" },
  { value: "research", label: "Research", kind: "research" },
  { value: "bookmarks", label: "Bookmarks", kind: "bookmark" },
] as const;

export function LibraryTabs() {
  const [threads, setThreads] = useState(initialThreads);
  const [query, setQuery] = useState("");

  const filtered = threads.filter((t) =>
    t.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Tabs defaultValue="threads" className="gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search library"
            aria-label="Search library"
            className="pl-8"
          />
        </div>
      </div>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <ThreadList
            threads={filtered.filter((t) => t.kind === tab.kind)}
            onTogglePin={(id) =>
              setThreads((prev) =>
                prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t)),
              )
            }
            onDelete={(id) => setThreads((prev) => prev.filter((t) => t.id !== id))}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
}
