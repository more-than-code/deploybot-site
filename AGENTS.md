# deploybot-site

The Deploybot overview (`README.md`) and the public site at `deploybot.dev` (the SvelteKit static app
at the repo root). Read `docs/site.md` first; the release path is `docs/spec-site-release.md`.

- Every claim on the site, in `static/llms.txt` and in `README.md` must match what Deploybot does in
  its latest release (bot-control-plane `CHANGELOG.md` at the release tag). Leave planned work out.
- No client JavaScript apart from the GoatCounter page-view script (Joe, 2026-12-13), no colour literals outside the theme tokens, no URL outside our hosts and
  `github.com/more-than-code/` (the tests and `pnpm guard` enforce it).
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
`CLAUDE.md`, `LICENSE`) skips all three; `design` skips `check` and `build` (the diagram test reads
it); `site` and `all` (workflows, scripts, manifests) skip nothing. A file in no group, or an empty
diff, runs every check; a push to `main` always does. Every tracked file must be in a group: the
job's coverage step fails otherwise, so place a new folder in the map.
