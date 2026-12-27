import { MoreHorizontal, Pin, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export type Thread = {
  id: string;
  title: string;
  date: string;
  kind: "thread" | "research" | "bookmark";
  pinned?: boolean;
};

export function ThreadList({
  threads,
  onTogglePin,
  onDelete,
}: {
  threads: Thread[];
  onTogglePin: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  if (threads.length === 0) {
    return <p className="py-8 text-sm text-muted-foreground">Nothing here yet.</p>;
  }

  return (
    <ScrollArea className="h-[60vh] rounded-lg border">
      <ul>
        {threads.map((thread, index) => (
          <li key={thread.id}>
            {index > 0 ? <Separator /> : null}
            <div className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 truncate text-sm font-medium">
                  {thread.pinned ? <Pin className="size-3.5 shrink-0" /> : null}
                  <span className="truncate">{thread.title}</span>
                </p>
                <p className="text-xs text-muted-foreground">{thread.date}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Thread actions"
                    />
                  }
                >
                  <MoreHorizontal />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onTogglePin(thread.id)}>
                    <Pin />
                    {thread.pinned ? "Unpin" : "Pin"}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => onDelete(thread.id)}
                  >
                    <Trash2 />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
