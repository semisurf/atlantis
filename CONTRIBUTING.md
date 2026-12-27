# Contributing

## Setup

1. Fork and clone the repository.
2. Use Node.js 22 or 24.
3. Run `npm install` and copy `.env.example` to `.env.local`.
4. Start the dev server with `npm run dev`.

## Workflow

1. Create a branch from `main`: `feat/<topic>` or `fix/<topic>`.
2. Make focused changes that follow the existing code style.
3. Run `npm run lint` and `npx tsc --noEmit` before committing.
4. Add an entry under *Unreleased* in `CHANGELOG.md`.
5. Open a pull request that explains what changed and why.

## Conventions

- Commit messages follow Conventional Commits (`feat:`, `fix:`, `docs:`).
- Put shared UI in `components/ui`, layout pieces in `components/app` or `components/console`, and page sections in `components/pages`.
- Use the `@/` import alias.

By contributing you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md)
and that your work is licensed under the [MIT License](LICENSE).
