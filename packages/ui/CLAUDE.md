# @tyalau/ui

React component library on Radix UI and Tailwind CSS v4. Published to npm, so user-facing changes here need a changeset (see the root `CLAUDE.md`). Repo-wide rules live in the root `CLAUDE.md` and `.claude/rules/` and apply here too.

## Commands

Run from the repo root with `--filter @tyalau/ui`, or from this folder:

- `pnpm storybook` — Storybook on port 6006
- `pnpm test` — runs the stories as tests in Chromium (Vitest + Playwright)
- `pnpm build` — `tsc` for components, then Tailwind for `dist/styles.css`
- `pnpm dev:components` / `pnpm dev:styles` — watch builds (started together by `pnpm dev` at the root)

## Component Structure

Components live in `src/components/<Name>/`:

```
components/Button/
├── Button.tsx          # Component implementation
├── variants.ts         # CVA variants (only when the component has variants)
├── Button.stories.tsx  # Storybook story (always)
└── index.tsx           # Barrel export
```

- **Public API**: `package.json` `exports` maps `./*` to `dist/components/*/index.js`, so a new folder is importable as `@tyalau/ui/<Name>` once it has an `index.tsx`. Nothing else is public.
- **Barrel**: `index.tsx` exports the component and its props type, and the `*Variants` function and `*VariantProps` type when `variants.ts` exists (see `Button/index.tsx`).
- **Variants**: use `class-variance-authority` (CVA) for every variant axis. Keep complex style strings in `variants.ts`. Components without variants (e.g. `Label`, `Popover`, `Portal`) have no `variants.ts`; do not add an empty one.
- **Composition**: use Radix `Slot` for polymorphic `asChild` (see `Button.tsx`).
- **Data attributes**: set `data-slot` on the element a component renders, plus `data-variant` / `data-size` where those props exist. They are used for styling and testing. (`ClientOnly`, `Field` and `Toast` render no element of their own and have none.)
- **Class merging**: combine classes with `cn()` from `@tyalau/ui/lib/utils`. Within this package that path resolves to `src/` through `tsconfig` `paths`; use relative imports for everything else.
- **Relative imports end in `.js`**: write `./variants.js` and `../Portal/index.js`, never `./variants` or `../Portal`. TypeScript keeps the specifier as written, and the published `dist` must be valid Node ESM. `module: nodenext` in `tsconfig.json` makes `pnpm check-types` fail on a missing extension.
- **Null checks**: use `isDefined()` from `src/lib/utils.ts`. The `eqeqeq` rule forbids `!= null`.

## Component Props

Define component props using these predefined values:

**Color** (default: `primary`): `primary` | `secondary` | `warning` | `error` | `success` | `info`

**Size** (default: `md`): `sm` | `md` | `lg`

**Gap** (for Flex spacing): `xs` | `sm` | `md` | `lg` | `xl`

**Reuse the shared type, don't re-declare it.** When you need these unions as a _type_ (story args, helper signatures, lookup maps), import `Size`/`Gap` from `src/shared/types.ts` or `ColorVariant` from `src/shared/colorVariants.ts` rather than re-writing the literal union (e.g. `'sm' | 'md' | 'lg'`). The CVA `variants.ts` files remain the definition site those types describe.

## Styling

- Reuse `colorVariants` and `variantColorCompoundVariants` from `src/shared/colorVariants.ts` for the color axis instead of writing new color class maps.
- **No dead or redundant utility classes**: every Tailwind class must have a visible effect on the element it is applied to. When adapting classes from shadcn/ui or another component, drop the ones that don't apply here. Flag these in code review:
  - **Dead marker/context classes** — `group` with no `group-*` descendant; `peer` with no `peer-*` sibling.
  - **Unused positioning context** — `relative` on an element with no absolutely-positioned (`absolute`/`inset-*`) descendant.
  - **Redundant sizing** — `aspect-square` alongside `size-*` (or equal `w-*`/`h-*`); duplicate/overridden utilities from the same group (e.g. two `font-*` weights on the same element).
  - **Classes for absent content** — `text-*`/`fill-current` color utilities on an element that renders no text or SVG using `currentColor`.

## Stories and Tests

- Every component needs a `<Name>.stories.tsx`. Stories are the tests: `pnpm test` runs them in the browser, and the a11y addon reports violations (set to `todo` in `.storybook/preview.tsx`, so they do not fail the run yet — still fix the ones you introduce).
- Follow the existing shape: `title: 'Components/<Name>'`, `argTypes` for every prop, and meta-level `args` that match the defaults. No need to add `tags: ['autodocs']`; `.storybook/preview.tsx` sets it for every story.
- Controls conventions for stories that hardcode props are in `.claude/rules/story-conventions.md`.
- Look up component props with the Storybook MCP rather than guessing them.
