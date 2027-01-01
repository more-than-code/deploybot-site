# Deploybot site (`deploybot.dev`)

The public site: the landing page (`/`), Docs (`/docs`), the security page (`/docs/security`, also in Chinese), a guide (`/guides/defect-drainer-worker`), an overview and an install guide in Simplified (`/zh-cn`, `/zh-cn/install`) and Traditional Chinese (`/zh-tw`, `/zh-tw/install`), `/privacy`, `/terms`, a 404 page, `llms.txt`, `robots.txt`,
`sitemap.xml`, the manifest and the brand files. It is a static site on Cloudflare Pages, built from
this repository by Pages' own Git integration, separate from the console and from the server release.
Spec: umbrella `docs/spec-site-pages.md` (rev 1, approved 2026-11-21); the release path is
`docs/spec-site-release.md`.

The site lived in bot-control-plane's `site/` folder until 2026-11-29. It was copied from the
console's `(site)` route group, `src/lib/site`, `src/lib/legal` and its static site files. Since the
cutover (2026-11-29, below) `deploybot.dev` is served only by the `deploybot-landing` Pages project;
the console's copies of these pages are no longer served there and go in a later server release.

## How it is built

SvelteKit 2 with `@sveltejs/adapter-static` (`strict: true`). `src/routes/+layout.ts` sets
`prerender = true`, `csr = false` and `trailingSlash = 'never'`, so every page is HTML written at build
time and Svelte does not run in the browser. The build has four scripts. On the docs pages, `/docs-nav.js` marks the section
being read ("Docs navigation" below). On the video's own page, `/video-count.js` counts plays ("The hero's video" below). On the pages with
the assistant, `/site-chat.js` works its panel ("The assistant" below). On every page, GoatCounter counts page views
(Joe, 2026-12-13), with site code `deploybot` (`https://deploybot.goatcounter.com/count`); it sets no cookie, and
the Privacy Policy names it. The public demo sends its own counts to the same site code (bot-control-plane `demo/README.md`, "Counting visits").
After the build, `site-check prune` (see Tests) deletes any `.js`, `__data.json` and
`version.json` file that is not listed under `scripts` in `site-check.config.mjs`, then `site-check count` puts GoatCounter's script on every page and the 404
page, but not in the video's frame (`noindex`). Product Kit pins the script's version and hash, so a changed script
does not run; the code is `goatcounter` in `site-check.config.mjs`. Never add the script by hand as well. `pnpm dev`
has no GoatCounter. `build/` then holds only HTML, CSS, images, text files, `docs-nav.js`, `video-count.js` and `site-chat.js`.

Cloudflare adds one more counter to the live site: Web Analytics (`https://static.cloudflareinsights.com/beacon.min.js`), switched on
in the Cloudflare dashboard, not in this repo (Joe, 2026-12-23). `pnpm guard` can't see it. The Privacy Policy describes it from
Cloudflare's documentation (developers.cloudflare.com/web-analytics, Dimensions, Data origin and collection, Core Web Vitals, read
2026-12-23); switching it off, or adding another counter, changes the policy too.

- `/` is the landing page (`About.svelte`, `build/index.html`): what Deploybot is worth to a visitor. `/docs` (`Docs.svelte`) has the
  setup and technical basics and links to the documentation in the repos, which it never copies (Joe, 2026-12-23;
  `docs/spec-landing-page.md`). `/privacy` and `/terms` are `privacy.html` and `terms.html`
  (Pages serves them without the extension).
- `/docs/security` (`Security.svelte`, words in `security-copy.ts`), with `/zh-cn/security` and `/zh-tw/security`, explains defense in depth:
  what each lock stops and what gets past it, protecting a project, and the ways back in (Joe, 2026-12-26; DD n5ok). The three languages
  make the same claims. The authority is bot-control-plane `docs/spec-protected-projects.md` and `api/README.md`; the console's labels are
  quoted as the console writes them. Its `ssh` section (Joe, 2026-12-29 and 2026-12-31; DD c2bu) takes its facts from bot-control-plane `docs/ssh-access-security.md` and says first who can use SSH sessions and the terminal today (`ssh.now`). The terminal a person types in is its part `ssh.terminal` (server v0.2.79; DD mb4k). The release that opens them to more people changes that note, the layer's name, the tile on Docs, `README.md`, `llms.txt` and the landing pages' line on a command line, and the Privacy Policy then covers the commands that are kept. It names no server of ours. The landing page's `limits` section links to it. It is made like Docs (below): the layers as a chain, each
  with what it stops and what gets past it, the ways back in as cards with their time first, and steps as numbered flows.
- `/docs#systems` lists the tested Linux systems (Joe, 2026-12-25), from `src/lib/site/tested-systems.ts`: a short table, system by
  processor type, and the test machines and limits behind an expander (Joe, 2026-12-26: a compact table, not cards). A cell names
  the latest bot-agent version that works there: no older versions and no upgrade wording (Joe, 2026-12-26). A new version goes on
  the page only after it was tested on a real machine, and what was not run with it is said behind the expander. What is not
  tested yet keeps its place, marked "Not tested". A system that was last tested with an older
  version keeps that version (Debian 13 on ARM64). What is known not to work on a system is marked in its row, said once in a note under
  the table and said in `llms.txt`, until a release has passed that step on a real machine. Every step and its version is in bot-agent `docs/tested-systems.md`. The landing
  pages name the systems that work, without versions, and `llms.txt` names them with versions.
- `/guides/defect-drainer-worker` (`src/lib/site/DdWorkerGuide.svelte`, linked from the footer, the
  sitemap and `llms.txt`) is the guide for running Defect Drainer's worker on a Deploybot host: the
  worker stays a host service with its own installer, and Deploybot manages its `policy.toml` and
  `secrets.env` as host config files (Joe, 2026-12-06). It links to the worker's host setup guide and
  to bot-agent's install guide and repeats only the `runner.toml` lines; keep those lines equal to
  bot-agent `docs/install.md`, Host config files.
- The Chinese pages (DD a8fm, Joe 2026-12-22) are linked from the header's language switch,
  part of Product Kit's shared header ("Frame" below). A language without the page gets its nearest one: its overview. `/zh-cn` is Simplified,
  written for hosts in mainland China; `/zh-tw` is Traditional, in Taiwan's terms, without the mainland advice. They are not
  a translation of every page: the overviews are the landing page (`About.svelte`) with the words of `about-zh.ts`, a still
  picture (`HeroPicture.svelte`: one release without and with Deploybot) in place of the English video, and one more section (below), and the guides (`InstallZhCn.svelte`, `InstallZhTw.svelte`, commands in `install-zh.ts`) cover an
  images-only host on the hosted service and connecting an agent, since `/docs` is in English.
  bot-agent `docs/install.md` is the authority: when a command or a printed line changes there, or a claim changes in
  `about-en.ts`, change it in both here too. The registry facts carry the date they were read from the vendors' docs (`CHECKED`). Nothing was
  tested on a host in mainland China, and the `/zh-cn` pages say so; take that out only after a real test. The layout has its
  Chinese words in `+layout.svelte`, and `src/hooks.server.ts` sets `<html lang>` at
  build time. This is not a translation system: that belongs in Product Kit.
- `src/routes/404/+page.svelte` is emitted as `build/404.html`, listed in `prerender.entries` because
  nothing links to it. Pages answers every unknown path with it and status 404, keeping the URL.
- `kit.paths.relative = false`: asset URLs are absolute (`/_app/...`), so `404.html` loads its CSS at any
  depth (`/a/b/c`).
- Dark mode follows the system: the Tailwind `dark` variant is `@media (prefers-color-scheme: dark)`
  and the dark tokens sit in the same media query. No script, no cookie, no theme switch (the apex has
  only ever run in system mode).
- Try the demo in the hero goes to `https://demo.deploybot.dev/`, the public demo (bot-control-plane `demo/`; DD 0fy2). Its page is in
  English and both Chinese; the Chinese pages open it in their own with `?lang=zh-CN` and `?lang=zh-TW`. The Privacy Policy has a "Public demo" entry: change both together.
- Get started on `/` goes to `/docs#start`; the header's Sign in, on every page, goes to
  `https://console.deploybot.dev/signin` (`src/lib/site/links.ts`). Until 2026-12-23 both went to the console, so the header
  left Sign in out on `/`.
- No page has a robots meta. Preview hosts and a direct `/404` request get `X-Robots-Tag: noindex` from
  `_headers` instead.

## Landing page sections

`tests/about-page.test.ts` reads this table: the page has exactly these sections, in this order, under the hero. A change to
the sections changes the table in the same pull request; a new rank needs Joe's yes.

| Section id | Question it answers | Rank | Weight |
|---|---|---|---|
| `value` | What does it do for me? | 1 | four cards, each with a small picture |
| `how-it-works` | What happens when I use it? | 2 | three steps and one simple diagram |
| `fit` | Is it for me? | 3 | two cards, one line on what it does not do, one line on the Linux systems tested, link to Docs |
| `limits` | What can my agent not do? | 3 | two short lists, one line on protected projects, links to Docs |
| `source` | Can I check it or host it myself? | 5 | two sentences, link to Docs |
| `start` | How do I begin? | 1 | closing band, repeats the hero's first two buttons |

The Chinese landing pages have the same sections, and `region` (what to know before starting there) after `fit`; the header links to it.

Try the demo stands beside Get started wherever that button is (Joe, 2026-12-29; DD 8sjy). It has its own look, a blue outline
with a light fill, an icon, "No account needed" and a green Live tag, so people notice it (Joe chose it from three looks,
2026-12-29); Get started, the filled one, stays the stronger. The tag's dot pulses slowly, and a shine crosses the button once.
The tag is fixed text: when the demo closes for longer (`DEMO_OPEN`), take it off (`live` in `about-en.ts` and `about-zh.ts`). The icon is a pointer, not a play sign, which would read as the video under it.
Get started and Connect your AI agent have a still icon each, the flag and the robot of the Docs sections they lead to
(Joe, 2026-12-29; DD 4fcs).

The page has no command, address, part name or tool jargon; that goes on `/docs`. It never says that a person approves every
change (the plan is confirmed through the agent), and the limit an agent can't change is the server's own list, not the catalog.

## Docs

`/docs` is made to be understood at a glance (Joe, 2026-12-26; DD 5xvl): a flow, an icon row or a tile before a paragraph, and
no motion.

- Each section has one icon, beside its heading.
- "What your agent can touch" uses the five things, the order and the icons of Product Kit's approval pages (`ApprovalTouches`:
  access key, host files page, programs play mark, secrets padlock, data database). None of the five means anything else on the
  page. Whether an agent "Can do" it or "Asks you" is a claim: check it against `static/llms.txt` after each server release.
- "Extra locks for what matters most" is the short overview of the security page: four tiles, each a link to its section there.
- "Connect your agent" is complete on the page: each way has the text to copy and what to do with it. It names no program that
  no release ships (`deploybot login`) and leaves the MCP README to Full docs (Joe, 2026-12-27; DD 0x5o).
- A state is a shape, a colour and a word together (tick, hand, dashed ring), never a colour alone.
- Check a change with the words hidden (`* { color: transparent !important }`): the parts must still tell themselves apart.

## Docs navigation

Docs, the security pages and the guides, in every language, stand inside Product Kit's `DocsNav` (Joe chose it for the family's sites,
2026-12-27; DD lkv5), which their route page puts around them. Privacy and Terms do not. From 1024 px it is a bar on the left that stays in view; below
that, "On this page" under the header opens the same list. The links and the list work without JavaScript.

- A new section joins the page's list (`contents` or `sections` in its component, `securitySections` in `security-copy.ts`); `tests/docs-nav.test.ts` compares
  the list with the page. A new docs page joins its language's `pages` in `src/lib/site/docs-nav.ts`, which each of them lists, and
  `scripts` in `site-check.config.mjs`.
- The docs pages of a language are on one level, so none has a way back above its title (Joe, 2026-12-27). On a phone the others are
  under "More docs" in the same list.
- From 1024 px the text is about 740 px wide, not the header's width: a row of more than four steps goes down the page.
- The kit's script `/docs-nav.js` (`src/routes/docs-nav.js/+server.ts`, DD ag3x) marks the section being read, in every browser. It reads only the page's own
  links and address, and sends and stores nothing. With JavaScript off, only Chrome and Edge mark the section, by CSS.

## Look

The landing page, in each language, takes its style from the Marketing OS landing page (Joe, 2026-12-25; DD rk5g):
falling digits and scan lines behind the page, a headline typed with a block cursor, small spaced labels behind an
accent square, very large tight headings closed by a small square, a running strip of the four value titles under the
hero, a shine and a pulsing dot on Try the demo, rows on hairlines with one plain icon each, a light that runs along the lines of the how-it-works picture, buttons that jump once
on hover (the video's and the assistant's, which are Product Kit's, too: `app.css` names them), sections that fade and rise as they scroll in, and a closing poster with the product's name very large over
a row of bars.

- Only the landing page. Docs, the guides, Privacy, Terms and the 404 page are for reading and stay plain; the header
  and footer are the same on every page (Joe, 2026-12-25).
- Colours stay the console's, light and dark as the visitor's system asks (Joe chose this over an always-black page
  after comparing both, 2026-12-25). The look adds three names in `src/app.css` (`--fx`, `--fx-dim`, `--fx-flicker`),
  each pointing at a console token, so the site has no colour of its own and the parity test holds.
- Everything is CSS (`src/app.css`, the `.fx-*` classes) and markup (`About.svelte`, `DigitRain.svelte`): no client
  JavaScript. The digits come from a fixed seed, so every build is the same, and they and the strip's words are in data
  attributes, so they are not page text. The headline's letters are hidden from screen readers; the `h1` names itself
  in full with `aria-label`.
- The digits are clear only in the empty margins beside the text column and faint behind it (a mask on `.fx-digits`),
  so text over a digit keeps its contrast. On a phone the column is the whole screen, so they are faint everywhere.
- The text above the hero's video stays short enough that the play button is on the first screen at 1280x800,
  1024x768 and 1366x768 ("The hero's video"). A larger headline or wider gaps there push it off: measure after a change.
- Motion has three stops. A visitor who asks for less motion (`prefers-reduced-motion`) gets a still page. The
  "Pause the motion" box under the strip stops what moves for ever (`:has(.fx-pause:checked)`). On paper
  (`@media print`) every section and the whole headline are there, without the digits and the strip. Sections rise only
  where the browser can tie an animation to scrolling (`animation-timeline: view()`); elsewhere they are simply shown.
- The idea is Marketing OS's; the code, class names and values are our own, and none of its pictures or video is used.
  Its repository is private: do not copy from it or from its stylesheet.
- The closing band has `overflow-clip`, not `overflow-hidden`: a hidden box counts as a scroller, so the shine there would
  follow it and never run.
- To see a whole page in one screenshot, give the browser a viewport as tall as the page: a full-page capture leaves the
  sections that have not scrolled in invisible.

## Frame

The header, the footer, the way back, the head tags, the video and the Updated date are Product Kit's shared landing page frame
(`@more-than-code/product-kit-site`, a pinned release, DD xbpf), the same on the family's sites. Never copy or patch it here: a
change goes to the DD project "Product Kit". This site gives it its look (the `--site-*` values in `src/app.css`, from the
theme tokens), its links and its words in three languages (`src/routes/+layout.svelte`). `site-check` reads the frame on every
built page against `frame` in `site-check.config.mjs`, so a change to a link or a section changes both.

| Part | Here |
|---|---|
| Brand | Deploybot, as the lockup picture, which holds the mark and the name |
| Page links, in order | Docs. Chinese pages: their overview's "before you start" section and their install guide. Each has the kit's icon for what it leads to (`docs`, `region`, `install`); Sign in has none (Joe, 2026-12-27; DD 2oh7) |
| GitHub | "Deploybot on GitHub", `https://github.com/more-than-code/bot-control-plane` |
| Languages | English, Simplified and Traditional Chinese (Joe, 2026-12-22); on phones the last row of Menu |
| Sign in | `https://console.deploybot.dev/signin` |
| Footer, in the kit's order | Docs; Security and the worker guide (ours); llms.txt, Privacy, Terms, Site source, the email, the Updated date |
| Sister products in the footer | Defect Drainer and Skill Forge; the three list each other (Joe, 2026-12-27) |
| Way back, above the title | None: every page under another page has the docs navigation, which lists the docs pages on one level (Joe, 2026-12-27) |

Above 640 px everything is in one row, which scrolls away with the page; at 640 px and below the row is the brand, Sign in and
Menu, and stays at the top. From 641 to 704 px the Chinese rows are set closer and a little smaller, so the logo keeps its shape.
The page links' icons show from 800 px and in Menu; from 641 to 799 px the row has their words only.
A new page under another page needs a `WayBack`, unless it stands in the docs navigation.

## The assistant

Every AI chat of ours is called Assistant (助手, 助理), here, in the demo and in the console, and by no other name (Joe, 2026-12-29;
bot-control-plane `console/docs/i18n-terms.md`). "Chat" is one conversation.

The three landing pages and every docs page (the pages in `src/lib/site/docs-nav.ts`) have a button in the bottom corner, **Ask the
assistant**, which opens the assistant (Joe, 2026-12-28, DD whov; docs pages 2026-12-29, DD o0zt; design: `docs/spec-site-chat.md`).
The button and its panel are Product Kit's `SiteChat`; the layout puts them on these pages after
the footer, with our words. The chat is a page of the demo server, `https://demo.deploybot.dev/ask` (bot-control-plane `demo/ask.go`),
in a frame that loads only when the button is pressed. Its address is `chat` in `site-check.config.mjs`, and `CHAT_URL` in `src/lib/site/links.ts`.

- That server lets only `https://deploybot.dev` show the page in a frame, so on a preview host the panel stays empty.
- It opens small. Its Enlarge button makes it a pane beside the page from 1200 px, and a larger box from 641 px; a phone has no such
  button (Joe, 2026-12-29, "Side pane, with a small script"; DD o0zt). Product Kit's script `/site-chat.js`
  (`src/routes/site-chat.js/+server.ts`) does this. If the script fails to load, the small panel
  still opens and closes; with JavaScript off, the kit hides the button, because the chat needs it.
- A link to this site in an answer changes the page, and the chat stays open; on a phone the chat closes so that the page shows. The
  script keeps two words in the tab's `sessionStorage`, open or closed and large or small, which the Privacy Policy names ("Technical data").
- The assistant's prompt lists the docs pages and the section ids it may link to (bot-control-plane `demo/ask.go`, "Pages you can send
  them to"): rename or remove one of them there too.
- With the pane open a page has 416 px less than the window, so the wide layouts of the docs pages go by the room of
  their section (`@container`), not by the window's width.
- The frame may ask for the microphone, for dictation. The site sends no `Permissions-Policy` header; one that turns the microphone
  off would break it.
- What the chat sends and keeps is in the Privacy Policy, "The assistant and AI agents": change both together.
- To take the chat off the site, remove `SiteChat` from the layout. To close only the chat, set `DEMO_ASK=off` on the demo entry.

## The hero's video

The home page's hero has the one-minute pitch video (Joe, 2026-12-23; DD 7uxv): Product Kit's `PitchVideo`, with our cover, title
and words from `src/lib/site/film.ts` and the files in `static/video/`. It has sound, so it plays only on a click, and it is on the
English page only, because the voice is English. The whole cover opens a lazy frame that loads only then, `/video/player`
(`src/routes/video/player/+server.ts`, the kit's `playerPage()`), whose video plays at once with the browser's own controls; its one
script only counts (below). `static/_headers` lets only our own pages frame it. In a browser with JavaScript switched off, the film waits for
a second press.

Every claim in the film must match the latest release, like the rest of the page; when one stops being true, change the film
and the text under it. Browsers and Cloudflare keep a video file for hours, so a changed film gets a new file name
(`pitch-5.mp4`). The film's first frame is the cover picture, a full scene, so play starts without a jump: a new cover
means a new opening. The play button lies on the cover's empty left side, with the length, and shows on the first screen at
1280x800. The voice is synthesized with Kokoro (open weights, Apache 2.0); the music and effects are our own.

Plays are counted in the site's GoatCounter (Joe, 2026-12-29; DD ukzz) by Product Kit's `/video-count.js`
(`src/routes/video-count.js/+server.ts`), which runs on the player's page only and counts through the GoatCounter script of the page around it:

| Event in the dashboard | Counted when |
|---|---|
| `video-play` | the film starts |
| `video-3s`, `-10s`, `-20s`, `-30s`, `-45s` | the visitor has watched that many seconds of it |
| `video-end` | the visitor has watched all but the last second |

A part skipped, a pause and a part seen twice add nothing. The figures are people, not plays: GoatCounter counts each event once per
visitor in about 8 hours, and keeps no number with it, so there are steps and no exact or average time. Its dashboard adds events to the
total of page visits unless its settings leave them out. The Privacy Policy, "Site visits", says all this is counted: a change to what is
sent changes that text too.

## The link preview image

`static/brand/og-image.png` (1200 × 630) is drawn from `docs/images/og-image.svg`: the brand, the headline and the value line,
so it changes when they do. To render it, open the SVG in Chromium at 1200 × 630 with the Inter font installed and take a screenshot.

## Commands

Node 22 or newer (`.node-version` pins 22 for Pages) and pnpm 10.

```bash
pnpm install --frozen-lockfile
pnpm check          # svelte-check, warnings fail
pnpm test           # source tests (node --test); needs the console, see parity below
pnpm build          # vite build + site-check prune and count -> build/
pnpm guard          # site-check, then tests/guard.build.ts, over build/
```

`pnpm dev` and `pnpm preview` use `127.0.0.1:5190`. Local preview does not apply `_redirects` or
`_headers`; only Pages does.

## Tests

- `about-page` (the landing page and its section table), `docs-page`, `docs-nav`, `seo-site`, `site-pages`, `llms-txt`, `brand`.
- `parity`: reads the console from `DEPLOYBOT_CONSOLE_DIR`, or from a `bot-control-plane` checkout next
  to this repo (`../bot-control-plane/console`), and fails when neither exists. CI clones
  bot-control-plane's `dev` branch for it. The site's theme tokens (`:root`, the dark block, `@theme inline`, `@layer base` in
  `src/app.css`) equal `console/src/app.css` (the console's `.dark` block is compared with the site's
  `prefers-color-scheme` block); the brand files the console keeps after the cutover (lockups,
  favicons, icons, `apple-touch-icon.png`, listed by name) are byte-equal; `favicon.ico`,
  `robots.txt` and `sitemap.xml` equal the console copies while the console has them (that check goes at
  the console cleanup, spec §3.4 step 5); `llms.txt` is not compared, because it describes the latest
  release and not `dev` (`llms-txt` checks that it names every released MCP tool: update that list after
  each server release); the manifest differs only in `start_url` (`/` here). When the console's theme or brand files change,
  copy them here, or this test fails at the site gates. The console gates do not run it; a console
  change shows up here at the next site CI run.
- `colour-literals`: the console's colour rule (same regexes as `console/tests/components-reuse.test.ts`):
  no `#hex`, `rgb(`, `oklch(` or `color-mix(in oklch` literal and no inline colour style in any `.svelte`
  file under `src/`, nor in `src/app.css` outside the light and dark token blocks. `src/app.html` (its
  `theme-color` metas) is the only file not scanned.
- `site-check` (first half of `pnpm guard`, needs `build/`): Product Kit's shared check for landing page sites
  (`@more-than-code/product-kit-site-check`, a pinned release), with this site's settings in `site-check.config.mjs`:
  the GoatCounter code, whose script must be on every page exactly once, and the addresses the files may name (our hosts,
  `github.com/more-than-code/`, the two sister products and the Privacy Policy's `https://www.privacy.org.nz`), and the shared frame ("Frame" above). It fails on any script that is not listed there,
  `.js` file or address, a link or `#section` that is not built, a page without its canonical link, link-preview tags or
  1200 × 630 picture, a relative address on the 404 page, and a `robots.txt`, `sitemap.xml`, `llms.txt` or `404.html`
  that is missing or does not match the pages. A new entry in the settings is reviewed like code. Never copy or patch
  the checker here: a bug or missing option goes to the DD project "Product Kit".
- `guard.build.ts` (second half of `pnpm guard`): what only this site promises. No robots meta; no
  `api2`/`console2`; no `/tree/dev` or `/blob/dev` links; the sister products in the footer; the video; no MCP
  address or prompt on `/`; `<html lang>` is `zh-CN` or `zh-TW` on the Chinese pages and `en` elsewhere; the 404 page's
  wording and no canonical; `favicon.ico`; the manifest's start page; `_redirects` and `_headers` exactly as below.

## Pages files (`static/_redirects`, `static/_headers`)

`_redirects` (spec §3.2). These URLs are indexed and linked today, so they keep working:

```
/about           /                                         301
/signin          https://console.deploybot.dev/signin      301
/signin/*        https://console.deploybot.dev/signin/:splat   301
/projects        https://console.deploybot.dev/projects    301
/projects/*      https://console.deploybot.dev/projects/:splat 301
```

`_headers`:

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer

/video/player
  ! X-Frame-Options
  X-Frame-Options: SAMEORIGIN

/llms.txt
  Content-Type: text/plain; charset=utf-8

/404
  X-Robots-Tag: noindex

https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
```

- The security headers match the console's `hooks.server.ts` for the site pages (`no-referrer`).
- The noindex rules use Cloudflare's documented host placeholders ("Prevent your pages.dev deployments
  showing in search results" in the Pages headers docs): `:project.pages.dev` is the project host
  (`deploybot-landing.pages.dev`) and `:version.:project.pages.dev` every preview and branch alias host.
  The spec's wording `https://*.deploybot-site.pages.dev/*` is not usable as written: `_headers` allows
  one splat per rule, and it would miss the bare project host. A placeholder never matches across a
  `.`, so neither rule can match `deploybot.dev`, and no rule names the apex.
- `/404`: a direct request for `/404` answers 200 with the 404 page, so it gets noindex. An unknown path
  is served `404.html` with status 404 and keeps its own URL, which the `/404` rule does not match, so it
  carries no `X-Robots-Tag` (a 404 is not indexed anyway). `/404.html` needs no rule: Pages answers it with
  a 308 redirect to `/404`.
- Pages joins a header matched by two rules with a comma. Only `X-Robots-Tag` on `/404` of a `pages.dev`
  host matches two rules (`noindex, noindex`, still valid); every other header is set by one rule.
- Redirects are applied before headers.

## Updated date

The footer shows "Updated <date>": the last commit that changed `src/` or `static/`, read from git at build time by Product
Kit's `siteUpdated()` in `src/routes/+layout.server.ts`. It is never the build clock, and the build fails when git gives no
date. Cloudflare Pages clones one commit only, so the kit fetches the rest of the history from this public repository first.

## Release path

| Branch | How it moves | What Pages does |
|---|---|---|
| `main` (default) | pull requests only, merged after review | builds production (`deploybot.dev`) |
| `claude/*` (agent work branches) | pushes from agent sessions | builds a preview per branch, so Joe can see each round from his phone before a merge (Joe, 2026-11-29). Preview URLs are public to anyone with the link |

There is no `dev` branch: the site is static files, so a merge into `main` is the release (Joe,
2026-12-05; `dev` was folded into `main` and deleted).

Nobody holds a deploy token. CI (`.github/workflows/ci.yml`, GitHub-hosted runners) runs install,
check, test, build and guard on every pull request into `main` and every push to it, and
never deploys. On a pull request it skips the checks the path map (`.github/path-gates.json`,
AGENTS.md) says the changed files cannot affect; a push to `main` runs them all. Pages runs build and guard too, so a build that fails the guard is never published.
Pages keeps every deployment: a rollback is "Rollback to this deployment" on an earlier production
deployment in the Pages dashboard.

To release: merge a reviewed pull request whose CI passed into `main`. The merge deploys production.

## Pages project (created 2026-11-29 in Joe's Cloudflare dashboard)

A direct-upload project cannot be connected to Git later, so the site moved to a new project. The
old direct-upload project `deploybot-site` and its API token were deleted on 2026-11-29.

| Setting | Value |
|---|---|
| Project | `deploybot-landing`, connected to `more-than-code/deploybot-site` |
| Production branch | `main` |
| Preview branches | custom: include `claude/*` (other branches are not built) |
| Framework preset | None |
| Build command | `pnpm build && pnpm guard` (Pages runs `pnpm install` first, detected from `pnpm-lock.yaml`) |
| Build output directory | `build` |
| Root directory | `/` |
| Environment variables (production and preview) | `NODE_VERSION=22`, `PNPM_VERSION=10.28.0` |
| Production address | `https://deploybot-landing.pages.dev` (first build: `main` at `ebc4b21`) |
| Custom domain | `deploybot.dev`, active since 2026-11-29 (moved from the old direct-upload project `deploybot-site`; apex CNAME to `deploybot-landing.pages.dev`, proxied) |

The variables are tool versions only: never put a secret in them, since every build of this public
repo can read them.

## Cutover

Spec-site-pages §3.4: check the Pages host (pages, redirects, 404, noindex), Joe adds `deploybot.dev`
as a custom domain of the Pages project, ops runs the apex checks, the Caddy apex block goes after a
day, and the next server release drops the console's copies. Rollback before the Caddy step: remove
the custom domain and restore the apex A record to us1. After the cutover, delete the old
direct-upload project `deploybot-site` and the Cloudflare API token that `deploy.sh` used.

Done 2026-11-29 on Joe's word: the apex was already a CNAME to the old direct-upload project
(`deploybot-site.pages.dev`), not an A record to us1, so the cutover was moving the custom domain
from `deploybot-site` to `deploybot-landing`. Joe then had the old project `deploybot-site` and
its API token (`deploybot-site Pages deploy`) deleted the same day. Rollback now: in
`deploybot-landing`, roll production back to an earlier deployment, or move `main` back.
