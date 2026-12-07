---
name: create-issue
description: Create or update a GitHub issue for this repo in the required format, with type and scope labels and a Phase on the Engineering Hub project. Use when the user asks to open, file or write up an issue.
---

# Create an issue

Show the user the draft (title, body, labels, Phase) and get a go-ahead before creating anything. Issues are visible on GitHub.

## Format

**Title**: start with an action verb ("Fix", "Add", "Update"), e.g. `Fix unhandled token color mixings in dark mode`.

**Body** must include these three headers:

1. **🎯 Goal** — 1-2 sentence statement of what the issue solves
2. **🛠️ Implementation Steps** — checkbox list of changes needed. Wrap file paths, commands and code references in backticks (e.g., `` `packages/ui/src/styles.css` ``, `` `pnpm build` ``)
3. **✅ Definition of Done** — clear acceptance criteria in bullet points

**Labels** — always assign one of each:

- `type:` — `type:bug`, `type:feature`, `type:refactor`, `type:engineering`, `type:docs`, `type:dx`
- `scope:` — `scope:ui`, `scope:configs`, `scope:starter`, `scope:workflows`

**Project fields**: Project "Engineering Hub" (number 3, owner `tyalau`). Phase is required and is chosen from the project's predefined phases. Assignee `tyalau` unless told otherwise.

## Create

1. Create the issue:

   ```sh
   gh issue create --title "<title>" --body-file <file> \
     --label type:<x> --label scope:<y> --assignee tyalau --project "Engineering Hub"
   ```

2. Look up the Phase field and its options (do not hardcode IDs):

   ```sh
   gh project field-list 3 --owner tyalau --format json
   gh project view 3 --owner tyalau --format json   # project id
   ```

3. Find the new issue's item id, then set the Phase:

   ```sh
   gh project item-list 3 --owner tyalau --format json   # match content.number
   gh project item-edit --project-id <project-id> --id <item-id> \
     --field-id <phase-field-id> --single-select-option-id <option-id>
   ```

When updating an existing issue, keep this structure and change only what was asked.
