# Claude Code Instructions for Engineering Hub

A pnpm + Turborepo monorepo: a React component library (`@tyalau/ui`), shared tooling configs, and two Next.js apps that are **starter boilerplates** consuming them. Required Node/pnpm versions live in the `engines` field of `package.json`.

Context is layered. This file holds what applies everywhere. More specific rules load only where they apply:

- `packages/ui/CLAUDE.md` — component structure, props, styling and stories for `@tyalau/ui`
- `.claude/rules/story-conventions.md` — story Controls conventions (loads under `packages/ui/**`)

## Apps are boilerplate

`apps/*` are minimal starters showing how a consumer uses the packages. Do not put reusable UI or shared logic in an app — it belongs in `packages/ui`.

## Architecture Boundaries

Dependencies point one way:

```
apps/*  ──►  @tyalau/ui  ──►  (no internal packages)
apps/*, packages/ui  ──►  @tyalau/eslint-config, @tyalau/typescript-config   (devDependencies only)
```

- `packages/*` must never import from `apps/*`.
- `@tyalau/*-config` packages must not import from `@tyalau/ui` or from each other. They are leaf packages.
- `@tyalau/ui` must not depend on `next` or any Next.js API. It must stay framework-agnostic React (peer: `react`, `react-dom`).
- Consume packages only through their public `exports`: `@tyalau/ui/<Component>`, `@tyalau/ui/lib/*`, `@tyalau/ui/styles.css`. Never import `@tyalau/ui/src/...` or reach into another package by relative path (`../../packages/...`).
- Declare internal dependencies as `workspace:*`. Prefer workspace imports over relative cross-package paths.
- A new shared concern gets a new package under `packages/` named `@tyalau/<name>`. Do not create `@repo/*` packages.

## Design Tokens

Tokens are CSS variables in `packages/ui/src/styles.css` (`:root` and `.dark`, OKLCH), exposed to Tailwind through `@theme inline`.

- Style with **semantic token utilities** only: `bg-primary text-primary-foreground`, `border-border`, `text-muted-foreground`, `ring-ring`, and the status colors `error`, `warning`, `success`, `info`.
- Never hardcode colors (`#fff`, `rgb()`, `oklch()`, `bg-blue-500`) in components or apps. If a color is missing, add a token instead.
- A new token must be defined in **both** `:root` and `.dark`, and mapped in `@theme inline`. Pair every surface token with a `-foreground` token.
- Tokens already switch with the `.dark` class, so you rarely need `dark:` variants. Use one only for a deliberate dark-only adjustment of a token (as `RadioCard` does with `dark:bg-input/30`), never to swap in a different color.
- Avoid Tailwind arbitrary values (`w-[137px]`, `text-[#333]`). Use the scale, or add a token if the value is a design decision.

## Accessibility & Radix UI

- Build interactive components on **Radix primitives** (`import { Dialog } from 'radix-ui'`, the single `radix-ui` package) rather than hand-rolling focus, keyboard or ARIA behavior.
- Keep keyboard support, focus management and visible focus (`focus-visible:ring-*`) intact. Never remove an outline without a replacement.
- Form controls need an accessible name: use the `Field` / `Label` components, or `aria-label` for icon-only controls (`IconButton` requires one).
- Use real elements (`button`, `a`, `input`). `jsx-a11y` is enabled in `@tyalau/eslint-config/react`; do not disable its rules to make code pass.
- The Storybook a11y addon runs on every story. Do not suppress violations — fix them or ask.

## Workflow

### Commands

Scripts are in the root `package.json` (`pnpm dev`, `build`, `lint`, `check-types`, `test`, `format`). Web runs on port 3000, docs on 3001. Non-obvious ones:

- Target one package with `--filter`, e.g. `pnpm build --filter=@tyalau/eslint-config` or `turbo lint --filter=@tyalau/ui`.
- Storybook (port 6006): `pnpm --filter @tyalau/ui storybook`.
- Release notes: `pnpm changeset`.

### Definition of Done

A change is done only when all of these hold for the modules it touches:

1. `pnpm lint` passes with zero warnings.
2. `pnpm check-types` passes.
3. `pnpm test` passes (UI behavior is covered by stories; add or update the story for any component change).
4. `pnpm build` succeeds.
5. A changeset is added for a user-facing change (feature, fix or breaking change) in a **published** package (`@tyalau/ui`, `@tyalau/eslint-config`, `@tyalau/typescript-config`, `@tyalau/prettier-config`). Not for dependency bumps, docs, CI, tests or refactors. Apps and `@tyalau/commitlint-config` never need one. The repo is in Changesets pre mode (`beta`).
6. No boundary or token rule above is violated.

Pre-commit hooks (Husky) run Prettier on staged files and validate commit messages. Do not bypass them with `--no-verify`.

### Dependencies

When bumping `next`, bump `eslint-config-next` to the same version or newer in the same PR.

When bumping `playwright`, update the Playwright container image tag in `.github/workflows/ci.yml` (`mcr.microsoft.com/playwright:v<version>-noble`) to the same major.minor in the same PR. Otherwise the Test job runs against browsers that don't match the installed version.

### Commits & Pull Requests

- Commits follow Conventional Commits. The message explains the **why**, not just the what.
- Keep the subject to 72 characters or fewer. Add a body only when the why isn't obvious from the subject: 2–4 sentences, no bullet lists restating the diff.
- Link related GitHub issues in the PR and give reviewers context. CI must pass before requesting review.

## Code Quality

- Follow the ESLint config (`@tyalau/eslint-config`: `base`, `react` or `next`), the Prettier config (`@tyalau/prettier-config`, sorts imports) and the TypeScript config (`@tyalau/typescript-config`: `nextjs`, `react-library` or `base`).
- **Naming**: published packages use the `@tyalau/` namespace. `web` is port 3000, `docs` is port 3001.
- **Styling decisions** (spacing, font weight, color defaults): reference what popular libraries do (Bootstrap, MUI, Chakra UI, Tailwind prose) before recommending a value.

### React Components

- No need to import React (React 17+ JSX transform).
- Use `type` instead of `interface` for component props.
- Use `React.ComponentProps<'div'>` (not `React.HTMLAttributes<HTMLDivElement>`) for prop types — covers `ref` natively on React 19.

### UI Components

Component structure, props, styling and story conventions for `@tyalau/ui` are in `packages/ui/CLAUDE.md`, which loads when you work in that package.

## GitHub Issue Formatting

When creating or updating GitHub issues, use this exact structure.

**Title**: start with an action verb ("Fix", "Add", "Update"), e.g. `Fix unhandled token color mixings in dark mode`.

**Body** must include these three headers:

1. **🎯 Goal** — 1-2 sentence statement of what the issue solves
2. **🛠️ Implementation Steps** — checkbox list of changes needed. Wrap file paths, commands and code references in backticks (e.g., `` `packages/ui/src/styles.css` ``, `` `pnpm build` ``)
3. **✅ Definition of Done** — clear acceptance criteria in bullet points

**Labels** — always assign one of each:

- `type:` — `type:bug`, `type:feature`, `type:refactor`, `type:engineering`, `type:docs`, `type:dx`
- `scope:` — `scope:ui`, `scope:configs`, `scope:starter`, `scope:workflows`

**Project fields**: Project "Engineering Hub"; Phase selected from the project's predefined phases (required); Assignee `@tyalau` unless otherwise specified.
