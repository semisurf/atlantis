import Link from "next/link";
import { Compass, LayoutGrid, Library, type LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/console/spaces", label: "Spaces", icon: LayoutGrid },
  { href: "/console/library", label: "Library", icon: Library },
  { href: "/console/discover", label: "Discover", icon: Compass },
];

export function QuickActions() {
  return (
    <nav
      aria-label="Quick actions"
      className="flex flex-wrap justify-center gap-2"
    >
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <Icon />
          {label}
        </Link>
      ))}
    </nav>
  );
}