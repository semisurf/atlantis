import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-6 py-20 text-center">
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        Welcome to Atlantis
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        A short description of what Atlantis does and who it is for.
      </p>
      <Link href="/console" className={cn(buttonVariants({ size: "lg" }))}>
        Get started
      </Link>
    </section>
  );
}
