---
paths:
  - '**/*.{ts,tsx}'
---

# Security

- Never pass unsanitized input to `dangerouslySetInnerHTML`, `innerHTML` or `eval`.
- Keep secrets out of client code and logs. In Next.js, anything prefixed `NEXT_PUBLIC_` ships to the browser.
- Do not store auth tokens in `localStorage`. Prefer `httpOnly` cookies.
- Allow-list URLs that come from user input (block `javascript:`) before using them in `href` or redirects.
