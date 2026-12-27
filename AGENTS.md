<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui (base-nova), lucide-react. Use Node 22 or 24.
- Import alias: `@/*` maps to the repo root.
- `components/app`: public layout. `components/console`: console layout. `components/pages/<area>/<page>`: page sections. `components/ui`: shadcn components.
- Console routes live in `app/console/*`. `app/console/layout.tsx` wraps them in `ConsoleLayout`.
- Before finishing a change, run `npm run lint` and `npx tsc --noEmit`.
- Only change what the user asked for. Do not wire components into routes unless asked.
