# Security Policy

## Reporting a vulnerability

Do not open a public issue for security problems. Report them privately through
GitHub: https://github.com/semisurf/atlantis/security/advisories/new

Include the affected route or component, steps to reproduce, and the impact you
expect. We aim to acknowledge reports within 5 business days.

## Supported versions

Only the latest commit on `main` receives security fixes.

## Secrets

Never commit secrets. Keep them in `.env.local`, which is git-ignored.
