<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/hero-dark.svg">
  <img src="public/images/hero-light.svg" width="100%" alt="Atlantis. Agentic search and answers for the open web.">
</picture>
</p>

<p align="center">
<a href="LICENSE"><img src="https://img.shields.io/github/license/semisurf/atlantis?style=flat-square&labelColor=0b2350&color=a4660f" alt="Licence: MIT"></a>
<a href="https://github.com/semisurf/atlantis/commits/main"><img src="https://img.shields.io/github/last-commit/semisurf/atlantis?style=flat-square&labelColor=0b2350&color=a4660f" alt="Last commit"></a>
<a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-a4660f?style=flat-square&labelColor=0b2350" alt="Built with Next.js 16"></a>
</p>

**Atlantis** is an open-source agentic search and answer engine for knowledge discovery, deep research and interactions with intelligent agents across the open web.

> [!NOTE]
> Early development. The landing page and the console interface are in place. The search and answer backend is not built yet, so chat does not return answers. See the [roadmap](ROADMAP.md).

## Quick start

Requires Node.js 22 or 24.

```bash
git clone https://github.com/semisurf/atlantis.git
cd atlantis
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000, or go straight to the console at http://localhost:3000/console.

## What we're building

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/search-dark.svg">
  <img src="public/images/search-light.svg" width="410" alt="Agentic search: Agents that look across the open web for you, instead of handing back a page of links.">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/answers-dark.svg">
  <img src="public/images/answers-light.svg" width="410" alt="Direct answers: Ask a question in plain words and get an answer you can read, not a list to sift.">
</picture>
</p>

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/research-dark.svg">
  <img src="public/images/research-light.svg" width="410" alt="Deep research: Longer questions get a longer dive: follow the trail, gather what matters, build it up.">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/agents-dark.svg">
  <img src="public/images/agents-light.svg" width="410" alt="Talk to agents: Work with intelligent agents in conversation, and keep going from where they left off.">
</picture>
</p>

## How it will work

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/flow-dark.svg">
  <img src="public/images/flow-light.svg" width="100%" alt="Planned flow: ask a question, search the open web, read what it finds, answer in plain words, then follow up with another question.">
</picture>
</p>

## Development

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Build for production     |
| `npm start`     | Run the production build |
| `npm run lint`  | Run ESLint               |

| Path                 | What's there                                                        |
| -------------------- | ------------------------------------------------------------------- |
| `app/`               | Routes: `/` is the landing page, `/console/*` is the console        |
| `components/app`     | Header, footer and layout for the public site                       |
| `components/console` | Sidebar, header and layout for the console                          |
| `components/pages`   | Page-specific sections, including the chat interface                |
| `components/ui`      | shadcn/ui components. Add more with `npx shadcn@latest add <name>`  |

Built with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui. More in the [architecture notes](docs/ARCHITECTURE.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first, and report vulnerabilities as described in [SECURITY.md](SECURITY.md). Changes are listed in the [changelog](CHANGELOG.md).

## Licence

[MIT](LICENSE)

---

More from semisurf: [Coral](https://github.com/semisurf/coral) · [Swash](https://github.com/semisurf/swash) · [Sonar](https://github.com/semisurf/sonar)
