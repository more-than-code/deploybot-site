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
