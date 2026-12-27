# Architecture

## Stack

- Next.js 16 (App Router), React 19
- Tailwind CSS 4
- shadcn/ui (`base-nova` style, built on `@base-ui/react`)
- lucide-react for icons
- TypeScript, ESLint
- Node.js 22 or 24

## Directory layout

```
app/
  layout.tsx            Root layout (fonts, global CSS)
  page.tsx              Landing page at /
  globals.css           Tailwind and shadcn theme tokens
  console/
    layout.tsx          Wraps console routes in ConsoleLayout
    page.tsx            Redirects /console to /console/home
    home/page.tsx
    spaces/page.tsx
    library/page.tsx
    discover/page.tsx
    settings/page.tsx
components/
  app/                  Public site layout: AppHeader, AppFooter, AppLayout
  console/              Console layout: ConsoleSidebar, ConsoleHeader, ConsoleLayout
  pages/app/home/       Landing page sections: Hero, HowItWorks, Faq, Cta
  ui/                   shadcn/ui components (generated, e.g. button)
lib/
  utils.ts              `cn` class-name helper
docs/                   Project documentation
public/                 Static assets
```

## Routing

| Route               | Source                          | Behavior                          |
| ------------------- | ------------------------------- | --------------------------------- |
| `/`                 | `app/page.tsx`                  | Landing page inside `AppLayout`   |
| `/console`          | `app/console/page.tsx`          | Redirects to `/console/home`      |
| `/console/home`     | `app/console/home/page.tsx`     | Heading only                      |
| `/console/spaces`   | `app/console/spaces/page.tsx`   | Heading only                      |
| `/console/library`  | `app/console/library/page.tsx`  | Heading only                      |
| `/console/discover` | `app/console/discover/page.tsx` | Heading only                      |
| `/console/settings` | `app/console/settings/page.tsx` | Heading only                      |

## Layouts

- **Root** (`app/layout.tsx`): sets up Geist fonts and global styles. It renders `children` directly.
- **Public site**: `app/page.tsx` renders `AppLayout` (header, main, footer) around the landing sections.
- **Console**: `app/console/layout.tsx` renders `ConsoleLayout` (sidebar, header, main) for every console route.

## Component conventions

- Each folder in `components/app` and `components/console` has an `index.ts` that re-exports its public components. Import from the folder, for example `@/components/console`.
- Page sections live in `components/pages/<area>/<page>` and are composed by the route file.
- Layout and section components are server components. `ConsoleSidebar` is a client component because it uses `usePathname` to highlight the active link.
- Shared UI primitives come from shadcn. Add them with `npx shadcn@latest add <name>`. Use `cn` from `@/lib/utils` to merge class names.
- The `@/*` alias maps to the repository root.

## Configuration

- Environment variables: copy `.env.example` to `.env.local`. Only `NEXT_PUBLIC_*` variables reach the browser.
- shadcn settings: `components.json`.
- Agent instructions: `AGENTS.md` (and `CLAUDE.md`, which imports it).
