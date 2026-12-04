---
paths:
  - '**/*.stories.tsx'
  - '**/*.{test,spec}.{ts,tsx}'
---

# Testing

- Test what a user sees and does, not implementation details such as internal state or class names.
- Query the way a user finds things: by role, label or text. Use `data-testid` only as a last resort.
- Do not wait with fixed sleeps. Await the UI.
- A bug fix comes with a test that fails without it.
