"use client";

import { Bot, Search, Telescope, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type SearchMode = "search" | "research" | "agentic";

const actions: {
  mode: SearchMode;
  label: string;
  hint: string;
  icon: LucideIcon;
}[] = [
  { mode: "search", label: "Search", hint: "Quick answers with sources", icon: Search },
  { mode: "research", label: "Deep research", hint: "In-depth, multi-step reports", icon: Telescope },
  { mode: "agentic", label: "Agentic", hint: "Let agents explore for you", icon: Bot },
];

export function QuickActions({
  value,
  onChange,
}: {
  value: SearchMode;
  onChange: (mode: SearchMode) => void;
}) {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap justify-center gap-2">
        {actions.map(({ mode, label, hint, icon: Icon }) => (
          <Tooltip key={mode}>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant={value === mode ? "secondary" : "outline"}
                  aria-pressed={value === mode}
                  onClick={() => onChange(mode)}
                />
              }
            >
              <Icon />
              {label}
            </TooltipTrigger>
            <TooltipContent>{hint}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
