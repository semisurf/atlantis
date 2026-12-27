import Link from "next/link";

export function AppHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold">
          Atlantis
        </Link>
      </div>
    </header>
  );
}
