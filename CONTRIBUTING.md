# Contributing

## Workflow

`main` is protected: no direct pushes, and a PR can only merge once **CI is green**. The
intended loop:

1. Branch off `main` with a semantic name (below).
2. Open a PR with a Conventional-Commit title (below).
3. Let CI run; enable **auto-merge** (squash) and it lands the moment checks pass.
4. The branch is deleted on merge.

## Branch names

Use a type prefix so Release Drafter can categorise the change:

```
feat/…    fix/…    chore/…    docs/…    ci/…    refactor/…    test/…
```

Example: `feat/documents-upload`, `fix/session-401-loop`.

## PR titles — Conventional Commits

The PR title becomes the squash-commit subject, so it must follow
[Conventional Commits](https://www.conventionalcommits.org/):

```
feat: upload a CV and extract its facts
fix: stop the session query retrying on 401
chore(deps): bump vite to 8.2
```

A workflow checks this on every PR, and the Release Drafter autolabeler reads the same
prefixes to build the draft release notes.

## Local checks

Run what CI runs before pushing:

```bash
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build
```

`pnpm format` auto-fixes style. If your change depends on a new backend endpoint, regenerate
the API types with `pnpm gen:api` and commit the result.
