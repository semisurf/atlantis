"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  LayoutDashboard,
  Library,
  LayoutGrid,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { ProfileBar } from "@/components/shared/console";
import { cn } from "@/lib/utils";

const items: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/console/home", label: "Home", icon: LayoutDashboard },
  { href: "/console/spaces", label: "Spaces", icon: LayoutGrid },
  { href: "/console/library", label: "Library", icon: Library },
  { href: "/console/discover", label: "Discover", icon: Compass },
  { href: "/console/settings", label: "Settings", icon: Settings },
];

export function ConsoleSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r md:flex">
      <div className="flex h-14 items-center px-6">
        <Link href="/console/home" className="text-lg font-semibold">
          Atlantis
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-4 text-sm">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted",
              pathname === href && "bg-muted font-medium",
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>
      <ProfileBar />
    </aside>
  );
}
