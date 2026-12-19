# Enigmatic Partners site: read this before changing anything

The marketing site for Enigmatic Partners, live at [enigmaticpartners.com](https://enigmaticpartners.com). Next.js 16 on Vercel; the app is in `apps/web` and the root scripts call into it. Business context: Notion › Enigmatic Partners.

## GitHub account

This repo belongs to **`enigmatic2025`** (`github.com/enigmatic2025/enigmatic_s`).
- **git needs no switching.** The remote is `git@github-enigmatic:enigmatic2025/enigmatic_s.git`, which picks this account's SSH key and commit name by itself (`~/.ssh/config` and `~/.gitconfig` on the Mac mini). If `origin` is an `https://` URL, set it to that.
- **gh does.** The gh CLI acts as whichever account is active, which is usually a different one. Prefix every gh command with the account's token:
  ```bash
  GH_TOKEN=$(gh auth token --user enigmatic2025) gh run list
  ```
  Don't run `gh auth switch`; it changes the account for every other repo and session too.

## Run and check

```bash
npm ci
npm run dev
npm run lint && npm run build
```
There are no unit tests yet and no CI; run lint and the build before pushing.

## Know before you change things

- `lib/site.ts` holds the site URL; `app/(internal)/styleguide` is the in-site style guide. Match it.
- Keep marketing page titles black on both lines. Use the `Heading` component’s `accent` prop for the line break. Preserve the original colors of SVG illustrations and third-party logos.
- Nodal (`github.com/enigmatic2025/nodal`) is a separate repo with its own AGENTS.md.

## Rules for every agent

- Secrets live in Vercel and `.env.local`. Never print, log or commit them, and never open a Notion page titled "Credentials".
- An audit uses Notion › Domain Knowledge › Web app audit (this site's row in the register). Findings that list security weaknesses stay out of git.
- A design checklist is a smell test, not a ban: keep a deliberate choice that looks good and say why.
- Commit straight to `main` and push; Vercel deploys `main`. Check the build after pushing.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
