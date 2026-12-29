# deploybot-site

The Deploybot overview (`README.md`) and the public site at `deploybot.dev` (the SvelteKit static app
at the repo root). Read `docs/site.md` first; the release path is `docs/spec-site-release.md`.

- Every claim on the site, in `static/llms.txt` and in `README.md` must match what Deploybot does in
  its latest release (bot-control-plane `CHANGELOG.md` at the release tag). Leave planned work out.
- No client JavaScript in the build apart from the GoatCounter page-view script (Joe, 2026-12-13) and three scripts of Product
  Kit's: on the docs pages, the one that marks the section being read (`/docs-nav.js`, DD ag3x); on the video's own page, the one
  that counts video plays (`/video-count.js`, DD ukzz); on the pages with the assistant, the one of its panel (`/site-chat.js`,
  Joe, 2026-12-29, DD o0zt). Cloudflare adds its Web
  Analytics script when it serves the live site (Joe, 2026-12-23); the Privacy Policy names both counters. No colour literals outside the theme tokens, no URL outside our hosts,
  `github.com/more-than-code/` and the two sister products in the footer (the tests and `pnpm guard` enforce it). The one page of another host in a frame is the assistant, `https://demo.deploybot.dev/ask`.
- The header, footer, way back, head tags, video and Updated date are Product Kit's shared landing page frame
  (`@more-than-code/product-kit-site`, pinned in `package.json`; `docs/site.md`, "Frame"). Never copy or patch it here: file the change in the DD project "Product Kit" and adopt the new tag.
- `pnpm guard` starts with Product Kit's `site-check` (settings: `site-check.config.mjs`), pinned and frozen the same way.
- Theme tokens and brand files stay equal to bot-control-plane's `console/` (`tests/parity.test.ts`).
- Work on your own branch and open pull requests into `main`, the only long-lived branch (no `dev`
  here, Joe 2026-12-05). Merging into `main` deploys production; each `claude/*` branch builds a
  preview first.
- Never put a secret in the Pages variables or in this repo: every build of this public repo can
  read them. Nobody holds a deploy token.

## Gates

Before you push, with a bot-control-plane checkout next to this repo (or `DEPLOYBOT_CONSOLE_DIR`
pointing at its `console/`):

```bash
pnpm install --frozen-lockfile && pnpm check && pnpm test && pnpm build && pnpm guard
```

CI (`.github/workflows/ci.yml`) runs the same on every pull request into `main` and every push to it.

Path map (`.github/path-gates.json`): on a pull request the `gates` job runs only the checks the
changed files need, decided by the product-kit `path-gates` action from the map on `main`. Checks:
`check`, `test`, `build` (build and guard). Group `docs` (`docs/`, `README.md`, `AGENTS.md`,
`CLAUDE.md`, `LICENSE`) skips all three; `site` and `all` (workflows, settings, manifests) skip nothing. A file in no group, or an empty
diff, runs every check; a push to `main` always does. Every tracked file must be in a group: the
job's coverage step fails otherwise, so place a new folder in the map.

## Merging into dev

This repo has no `dev` (Joe, 2026-12-05): every pull request goes into `main`, and each one is a release pull request, so the Project's CI policy (Joe, 2026-12-21) applies like this:

1. CI (`.github/workflows/ci.yml`) runs on pull requests into `main`, pushes to `main` and `workflow_dispatch`, on GitHub-hosted runners only (a public repo never uses the shared self-hosted runner). There is no `dev` for it to skip. Keep its triggers in line with this section.
2. The author merges the latest `origin/main` into the branch and runs the gates its changed paths select before opening the pull request, with Node 22 and pnpm:

   ```bash
   git fetch origin main && git merge origin/main
   pin=$(grep -rhoE 'actions/path-gates@[0-9a-f]{40}' .github/workflows | head -n1 | cut -d@ -f2)
   gates=$(cd "$(mktemp -d)" && pwd -P)/path-gates.mjs
   curl -fsSL "https://raw.githubusercontent.com/more-than-code/product-kit/$pin/actions/path-gates/index.mjs" -o "$gates"
   node "$gates" run origin/main
   ```

   This takes the kit's file at the commit `ci.yml` pins. `run` refuses a branch without the latest `origin/main`, checks the map's coverage, picks the checks with the map on `origin/main`, runs each one's `commands` and stops at the first failure. When the branch changes a command, it prints both versions and runs nothing: read the difference, then add `--accept-commands`. A run that ends without the result table did not pass, whatever its exit code: releases before v0.3.1 did nothing and exited 0 when the file's path went through a symlink, hence `pwd -P`.
3. The independent review thread, never the author, merges the latest `origin/main` into the branch on its own machine, runs the same gates, and approves only if they pass. If `main` moves first, it merges the new `main` in and tests again. It never rebases a pushed branch.
4. No check is required on `main` (no ruleset or branch protection names one).
