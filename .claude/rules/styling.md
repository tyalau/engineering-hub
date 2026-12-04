---
paths:
  - '**/*.tsx'
---

# Styling

- Use design tokens through semantic utilities (`bg-primary`, `text-muted-foreground`). Do not hardcode colors or use palette utilities (`bg-blue-500`). If a color is missing, add a token.
- Avoid arbitrary values (`w-[137px]`). Use the scale, or add a token when the value is a design decision.
- Merge conditional classes with `cn()`, not string concatenation. Tailwind cannot see class names built at runtime (`bg-${color}-500`).
- Build mobile-first: unprefixed utilities for the base, `md:` and `lg:` to enlarge.
