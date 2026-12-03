---
paths:
  - 'packages/ui/**'
---

# Story Conventions

Component docs, props and story workflow come from the Storybook MCP server, which provides its own instructions when connected. If it is unreachable, say so and ask the user to start Storybook (`pnpm --filter @tyalau/ui storybook`) instead of guessing props.

## Story Args & Controls

Keep the Controls panel honest — a control that doesn't drive what's on screen is misleading. When a story hardcodes prop values (e.g. a `render` that lays out multiple instances with fixed `size`/`color`, or a matrix/showcase story), the meta-level `args` no longer reflect the rendered output, so disable the controls those props map to:

- **Disable the affected controls** when only some props are hardcoded — set `argTypes: { size: { control: false }, color: { control: false } }` for the props the story overrides.
- **Disable all controls** for pure showcase/matrix stories that ignore `args` entirely — set `parameters: { controls: { disable: true } }`.
- Only expose controls for props the top-level `args` actually feed into the rendered component.
