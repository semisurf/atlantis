# Atlantis

A Next.js app built with the App Router, Tailwind CSS 4, shadcn/ui and lucide-react.

## Requirements

- Node.js 22 or 24 (Next.js 16 needs >= 20.9)
- npm

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Build for production     |
| `npm start`     | Run the production build |
| `npm run lint`  | Run ESLint               |

## Project structure

- `app/`: routes. `/` is the landing page. `/console/*` is the console (home, spaces, library, discover, settings).
- `components/app`: header, footer and layout for the public site.
- `components/console`: sidebar, header and layout for the console.
- `components/pages`: page-specific sections.
- `components/ui`: shadcn/ui components. Add more with `npx shadcn@latest add <name>`.

## Project docs

[Contributing](CONTRIBUTING.md) | [Roadmap](ROADMAP.md) | [Changelog](CHANGELOG.md) | [Security](SECURITY.md) | [Code of Conduct](CODE_OF_CONDUCT.md) | [License](LICENSE)
