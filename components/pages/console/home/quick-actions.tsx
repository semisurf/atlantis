import Link from "next/link";
import { Compass, LayoutGrid, Library } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const actions = [
  { href: "/console/spaces", label: "Spaces", icon: LayoutGrid },
  { href: "/console/library", label: "Library", icon: Library },
  { href: "/console/discover", label: "Discover", icon: Compass },
];

export function QuickActions() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href}>
          <Card className="transition-colors hover:bg-muted">
            <CardContent className="flex items-center gap-3">
              <Icon className="size-5" />
              <span className="font-medium">{label}</span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
