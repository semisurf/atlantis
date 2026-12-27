import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section className="flex flex-col items-center gap-4 rounded-lg bg-muted py-16 text-center">
      <h2 className="text-3xl font-semibold">Ready to get started?</h2>
      <p className="text-muted-foreground">
        A short line encouraging the visitor to take action.
      </p>
      <Link href="/console" className={cn(buttonVariants({ size: "lg" }))}>
        Get started
      </Link>
    </section>
  );
}
