"use client";

import { useState } from "react";
import { ArrowUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { QuickActions, type SearchMode } from "./quick-actions";
import { WelcomeHeader } from "./welcome-header";

const sources = ["Web", "Academic", "Library"];

export function HomePage() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<SearchMode>("search");
  const [source, setSource] = useState(sources[0]);

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col justify-center gap-8">
      <WelcomeHeader />
      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-xl border bg-card p-3"
      >
        <Textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything..."
          rows={3}
          className="resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
        <div className="mt-2 flex items-center justify-between">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="ghost" size="sm" />}
            >
              {source}
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {sources.map((item) => (
                <DropdownMenuItem key={item} onClick={() => setSource(item)}>
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            type="submit"
            size="icon"
            disabled={!query.trim()}
            aria-label="Submit"
          >
            <ArrowUp />
          </Button>
        </div>
      </form>
      <QuickActions value={mode} onChange={setMode} />
    </div>
  );
}
