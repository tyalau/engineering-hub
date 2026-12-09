---
name: dependabot-triage
description: Triage a Dependabot pull request (or all open ones): summarize what changed, find breaking changes that matter for this repo, and say whether it is safe to merge or needs a changeset or follow-up. Read-only. Use when the user asks to triage, review or summarize Dependabot PRs or dependency bumps.
---

# Dependabot triage

Read each Dependabot PR and report whether it is safe to merge. **Read-only: never merge, approve, push or edit files.** Post a comment only when asked, or when running in CI.

## 1. Find the PRs

A PR number was given: use it. Otherwise list the open ones: `gh pr list --author "app/dependabot" --state open`.

## 2. Read what changed

- `gh pr view <n> --json title,body,files` and `gh pr diff <n> -- '*.json' '*.yml' '*.yaml'`. Skip `pnpm-lock.yaml`.
- Dependabot's PR body already holds release notes and a changelog excerpt. Use them first.
- For each package, note: from and to version, bump type (major, minor or patch), which `package.json` it is in, and whether it is `dependencies`, `devDependencies` or `peerDependencies`.
- A **major** bump, or a minor bump of a package that ships config or rules: read the changelog or release notes of every version crossed. Use `gh api repos/<owner>/<repo>/releases` or the links in the PR body.

## 3. Check what it means for this repo

- **Usage:** `grep` the repo for the API, option or preset the breaking changes name. A breaking change only matters if the repo uses it. Look at how the package is wired in, for example whether an ESLint plugin's preset is spread into `packages/eslint-config`.
- **Changeset:** apply the rule in the root `CLAUDE.md` (Definition of Done).
- **Security:** if the PR fixes a vulnerability, say so and what it fixes.

## 4. Report

One block per PR, short:

```md
**#<n> <package> <from> to <to> (<bump>, <dev|runtime|action>)**
Verdict: Safe to merge | Needs a look | Needs a changeset | Needs a follow-up

- What changed: <one line>
- Matters here: <breaking change used in this repo, with file path> or "nothing used"
- Do: <exact action, or "merge">
```

Keep each block under 15 lines. List only breaking changes the repo actually uses, at most 3, and skip ones that do not apply. Put anything you could not confirm on one line starting with "Unverified:" and do not guess. Several PRs: list them, most risky first.
