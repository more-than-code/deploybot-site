# Spec: a simpler landing page and a Docs page

Status: approved by Joe 2026-12-23 ("Build it as shown": both pages after the video merges, without the "Three ways to let AI
run your servers" comparison, with a preview before it goes live). Defect Drainer: DEF-20261223-landing-page-keep-it-to-the-value-move-t-egjx.
Tier 3 (a user-visible flow). No API, protocol or migration change.

## Goal

A first-time visitor learns in a minute what Deploybot is worth to them. Setup and technical detail move
to one new page, `/docs`, which holds the basics and links to the full documentation on GitHub.

## Landing page (`/`)

Today: 11 sections, about 1,100 words. Proposed: a hero and 6 sections, about 480 words.

| Section id | Question it answers | Rank | Weight |
|---|---|---|---|
| `value` | What does it do for me? | 1 | four cards, each with a small picture |
| `how-it-works` | What happens when I use it? | 2 | three steps and one simple diagram |
| `fit` | Is it for me? | 3 | two cards and one line on what it does not do |
| `limits` | What can my agent not do? | 3 | two short lists, link to Docs |
| `source` | Can I check it or host it myself? | 5 | two sentences, link to Docs |
| `start` | How do I begin? | 1 | closing band, repeats the hero's buttons |

- Hero: the headline stays. The pitch video (its own pull request, which merges first) sits right under the
  text and buttons. The five-step ring goes: the video and How it works cover it.
- The section order test reads this table, which moves to `docs/site.md` when the page is built.

## Where today's content goes

| Today | Goes to |
|---|---|
| Flow diagram, "Why it is safe", chat example | the value cards, How it works and the video |
| "Use it with your AI agent" (prompt, MCP address) | `/docs#agent`, reached from a hero button |
| Feature list (8 groups) | a short list in `/docs#features`, the full list in the README |
| Component diagram, table, self-hosting needs | `/docs#parts` |
| "Three ways to let AI run your servers" | removed from the site |
| Get started steps | `/docs#start` |

## Docs page (`/docs`)

Get started, connect your agent, how it stays safe, features, parts and self-hosting, and links to the
documentation on GitHub. It never copies that documentation.

## Header

The shared family header: Deploybot, Docs, GitHub, Sign in; at 640 px and below, Deploybot, Sign in and Menu.
Two points differ from today or from the family header:

- Sign in shows on `/` too. Get started then goes to `/docs#start`, so the two buttons do different things.
- The language switch stays, as this site's exception; on phones it moves into Menu.

## Claims

Every sentence must hold for the latest server and agent release. In particular:

- No "you approve every change": the plan is confirmed through the agent. Docs says "plan, then confirm".
- The limit an agent cannot change is the server's own list, not the project's catalog.
- "The last good version comes back" needs a health check and an earlier running version; Docs says so.

## Kept as it is

Chinese pages (a follow-up brings their overviews in line; only their header changes here), Privacy, Terms,
the Defect Drainer worker guide, no client JavaScript but GoatCounter, theme tokens, and old links:
`#connect-title` and the other old section anchors open `/` at the top.

## Acceptance

- The built page has the sections above in this order, and no command, MCP address or component name.
- Every link from the landing page into `/docs` reaches its anchor; the MCP address on `/docs` equals the one
  in `llms.txt`; `/docs` is in the sitemap and `llms.txt`.
- The header is one row at 641 px and up, and three entries at 640 px and below, on every page.
- No sideways scroll from 320 px up; WCAG AA contrast in light and dark.
- `pnpm check && pnpm test && pnpm build && pnpm guard` pass with nothing skipped.

`static/llms.txt` and `static/sitemap.xml` must equal bot-control-plane's copies, so a small paired pull
request there merges into `dev` first.

## Rollback

Revert the merge, or roll back to the earlier deployment in Cloudflare Pages.
