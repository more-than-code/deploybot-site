# Spec: the site's own repo and release path

Status: proposed 2026-11-29, waiting for Joe's approval (Tier 3: a release path and a CI workflow).
Requested by Joe on 2026-11-29: the landing page and site content move into this repo (renamed from
`more-than-code/deploybot`), with their own release path to Cloudflare Pages, as Defect Drainer
(`defect-drainer-site`) and Skill Forge (`skill-forge-site`) already do. Computerless plan item S11:
the site deploys from a merge, with no token on any machine.

## 1. Before and after

| | Before | After |
|---|---|---|
| Source | bot-control-plane `site/` | this repo, at the root (`src/`, `static/`, `tests/`, `scripts/`, `design/`) |
| Deploy | `site/scripts/deploy.sh` on Joe's Mac, Wrangler direct upload with a Cloudflare API token in `~/.config/deploybot/cloudflare-pages-token` | Cloudflare Pages Git integration: a push to `main` deploys production, a push to `dev` a preview. No token anywhere |
| Pages project | `deploybot-site` (direct upload) | `deploybot-landing` (Git). A direct-upload project cannot be switched to Git |
| Gates | by hand, before `deploy.sh` | CI on every PR and push to `dev`/`main` (`.github/workflows/ci.yml`), and Pages runs build and guard before publishing |
| Licence of the site code | AGPL-3.0-only (bot-control-plane) | Apache-2.0, this repo's licence (Joe chose it 2026-11-29) |
| `GITHUB_URL` (the About page's GitHub link) | `more-than-code/deploybot` (redirects since the rename) | `more-than-code/deploybot-site`, in the site and the console |

The pages, `_redirects`, `_headers`, `llms.txt` and the built output are unchanged: `build/` is byte
for byte what `site/` built, apart from the GitHub link.

## 2. Decisions

- **D1 Git integration, not a token in GitHub.** It is what both sibling sites use, needs no secret
  in GitHub or on a machine, and gives a preview of `dev` for free. A GitHub Actions upload with a
  `site` environment secret would also work, but keeps a long-lived token.
- **D2 Branches.** _Superseded 2026-12-05 (Joe): `dev` is gone; pull requests go into `main`, which is
  the default branch and production (docs/site.md, Release path)._ Original: `dev` stays the default branch and takes pull requests (project rule). `main` is
  created from `dev` and is production; it moves only by fast-forward from `dev`, by Joe or a release
  thread on Joe's word. Same as Skill Forge.
- **D3 Previews.** Pages builds `dev` only; PR branches are not built, so no unreviewed branch gets a
  public URL.
- **D4 Parity with the console.** `tests/parity.test.ts` keeps comparing the theme and brand files
  with bot-control-plane's `console/`. It reads `DEPLOYBOT_CONSOLE_DIR` or a sibling
  `../bot-control-plane` checkout and fails without one; CI clones bot-control-plane `dev`
  anonymously (it is public). Pages runs only build and guard, which need no console.
- **D5 Node and pnpm.** Node 22 (`.node-version`, `NODE_VERSION`) and pnpm 10.28.0, as the siblings.
  Wrangler and its `workerd` exception are dropped: nothing uploads from a machine any more.

## 3. Changes

- **deploybot-site** (this PR): the app, `docs/site.md` (from `site/README.md`, with the new release
  path), this spec, `AGENTS.md`, `.github/workflows/ci.yml`, a row for this repo in `README.md`.
- **bot-control-plane** (paired PR): removes `site/` (and with it `deploy.sh`), points `AGENTS.md`
  and `README.md` at this repo, and sets the console's `GITHUB_URL` to `more-than-code/deploybot-site`.
  Merge it after this one.

## 4. Joe's steps (phone browser)

1. Approve and merge this PR into `dev`, then the bot-control-plane PR.
2. Say yes in the thread and a session creates `main` from `dev` (or: GitHub, this repo, Branches,
   New branch `main` from `dev`).
3. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git. Install or allow the
   Cloudflare Pages GitHub app for `more-than-code/deploybot-site` only. Then the settings in
   `docs/site.md` ("Pages project"): name `deploybot-landing`, production branch `main`, build
   command `pnpm build && pnpm guard`, output `build`, variables `NODE_VERSION=22` and
   `PNPM_VERSION=10.28.0`. Save and deploy.
4. In the project's Settings, Builds, Branch control: preview branches "Custom", include `dev`.
5. Open `https://deploybot-landing.pages.dev`: About, `/privacy`, `/terms`, `/about` redirects to `/`,
   an unknown path shows the 404 page.
6. The cutover (spec-site-pages §3.4), when ready: Custom domains, add `deploybot.dev`. The ops apex
   checks and the Caddy apex removal follow as that spec says.
7. After the cutover: delete the old direct-upload project `deploybot-site`, revoke its API token
   (My Profile, API Tokens), and delete `~/.config/deploybot/cloudflare-pages-token` on the Mac.
   S11 is then done.

Optional: GitHub rulesets on `dev` (PRs only, CI `gates` required) and `main` (fast-forward only, no
force push or deletion), as Skill Forge has.

## 5. Rollback

Before the cutover nothing serves from the new project, so a rollback is closing the PRs (the old
`site/` and `deploy.sh` stay on bot-control-plane `main` until its next release). After the cutover:
promote an earlier deployment in Pages, or remove the custom domain and restore the apex A record to
us1 (spec-site-pages §3.4).
