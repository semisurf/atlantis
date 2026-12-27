import Link from "next/link";

export function ConsoleSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r md:block">
      <nav className="flex flex-col gap-1 p-4 text-sm">
        <Link
          href="/console"
          className="rounded-md px-3 py-2 hover:bg-muted"
        >
          Overview
        </Link>
      </nav>
    </aside>
  );
}
