# hirees-frontend

The dashboard SPA for **[hirees.me](https://hirees.me)** — where a signed-in user manages
their hosted CV page and the AI assistant recruiters chat with. It talks to the
[portfolio-backend](https://github.com/SouhaibBenFarhat/portfolio-backend) Django API and
generates its TypeScript types from that backend's OpenAPI contract, so the two can't drift.

Deployed to **[app.hirees.me](https://app.hirees.me)** as a Render Static Site, released by CI once `main` is green.

## Stack

| Concern       | Choice                                                           |
| ------------- | ---------------------------------------------------------------- |
| Build tool    | **Vite** (React plugin)                                          |
| UI            | **React 19** + **TypeScript** (strict)                           |
| Styling       | **Tailwind CSS v4** (first-party Vite plugin, tokens in CSS)     |
| Primitives    | **Radix UI** under a small hand-owned ui-kit (`src/ui`) with cva |
| Routing       | **TanStack Router** (code-based, fully typed)                    |
| Data          | **TanStack Query** (hooks in each feature's `api/`)              |
| Types         | **openapi-typescript** — generated from the backend's OpenAPI    |
| Tests         | **Vitest** + Testing Library (jsdom)                             |
| Lint / format | **ESLint** (flat config) + **Prettier**                          |
| Package mgr   | **pnpm**                                                         |

## Quick start

```bash
pnpm install
pnpm dev            # http://localhost:5173
```

Copy `.env.example` to `.env.local` to point at a local backend for development.

## Authentication

The **backend owns sign-in** — this SPA has **no sign-in UI of its own**. On load it checks the
backend session (`GET /api/me`, credentials included) and redirects anyone signed out to the
backend's own `/signin` (see `src/app/AuthGate.tsx`); after signing in there, the backend
redirects back here. In production the SPA talks to the backend at its **apex** host
(`hirees.me`) so the session cookie is same-site with `app.hirees.me`. Full write-up:
`docs/auth.md` in the backend repo.

## Scripts

| Script           | Does                                                    |
| ---------------- | ------------------------------------------------------- |
| `pnpm dev`       | Vite dev server                                         |
| `pnpm build`     | Typecheck (`tsc -b`) then production build              |
| `pnpm preview`   | Serve the production build locally                      |
| `pnpm typecheck` | `tsc -b` (no emit)                                      |
| `pnpm lint`      | ESLint                                                  |
| `pnpm format`    | Prettier write (`format:check` in CI)                   |
| `pnpm test`      | Vitest run (`test:watch` for watch mode)                |
| `pnpm gen:api`   | Regenerate `src/lib/api-types.ts` from the backend spec |

## Project structure

```
src/
├── app/                # composition root
│   ├── providers.tsx   #   Query + Router providers
│   ├── router.tsx      #   route tree (code-based) + typed router
│   └── routes/         #   one component per page
├── features/           # feature modules, each self-contained
│   └── <feature>/
│       ├── api/        #   TanStack Query hooks for this feature
│       └── components/ #   this feature's components
├── ui/                 # the ui-kit — Radix + Tailwind primitives (Button, Card, Dialog…)
├── lib/                # cross-cutting: api base, query client, cn(), generated api-types
└── styles/             # global.css — Tailwind import + design tokens
```

The rule of thumb: **feature-owned code lives under `features/<name>/`**; only genuinely shared
things (the ui-kit, the api client, the query client) live in `ui/` and `lib/`.

## API types (contract-driven)

`src/lib/api-types.ts` is **generated** from the backend's OpenAPI spec — never edit it by
hand. Regenerate after the backend contract changes:

```bash
pnpm gen:api
```

CI keeps this honest: on a push to the backend's `main` that changes `openapi.yaml`, the
backend fires a `repository_dispatch`, and the **Sync API types** workflow here regenerates the
file and opens a PR. Feature query hooks read their request/response types from this file
(see `src/features/health/api/useHealth.ts` for the pattern), so a breaking API change surfaces
as a TypeScript error rather than a runtime surprise.

## Conventions

- **Branches:** `feat/…`, `fix/…`, `chore/…`, `docs/…`, `ci/…`.
- **PR titles:** Conventional Commits (`feat: …`, `fix: …`) — checked on every PR and read by
  Release Drafter.

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## CI / CD

- **CI** (`.github/workflows/ci.yml`) runs typecheck, lint, format-check, test, and build on
  every PR and push to `main`. It's the required check — `main` is protected and a PR can only
  merge once it's green (auto-merge lands it when checks pass).
- **Deploy** runs only after CI is green: the `Deploy to Render` workflow (`deploy.yml`) fires
  on a **successful CI run on `main`** and calls Render's deploy hook, so a red suite — or a
  `main` that broke after merge — never reaches production. Render's own auto-deploy is **off**;
  it builds and serves `dist/` at `app.hirees.me`. (Needs the `RENDER_DEPLOY_HOOK` repo secret.)
- **Release Drafter** keeps a categorised draft release from merged PRs.
