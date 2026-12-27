export function AppFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center px-4 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Atlantis
      </div>
    </footer>
  );
}
