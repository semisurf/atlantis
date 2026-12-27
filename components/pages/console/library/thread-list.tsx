export function ThreadList({ threads = [] }: { threads?: string[] }) {
  if (threads.length === 0) {
    return <p className="text-sm text-muted-foreground">No threads yet.</p>;
  }

  return (
    <ul className="divide-y rounded-lg border">
      {threads.map((thread) => (
        <li key={thread} className="p-4 text-sm">
          {thread}
        </li>
      ))}
    </ul>
  );
}
