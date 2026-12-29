# A support chat on the landing page

Rev 4, 2026-12-30 (what changed since the approval is listed at the end). **Rev 1 approved by Joe on 2026-12-28 (decision card: "Approve the design"). The button goes live with pull request 70, on Joe's word of 2026-12-29: "can you release the assistant chat in landing page now".** Defect Drainer `DEF-20261228-support-chat-for-visitors-on-deploybot-d-whov` (requirement, P2). Tier 3: a new flow that strangers reach. Three pull requests: bot-control-plane (`demo/`, [PR 354](https://github.com/more-than-code/bot-control-plane/pull/354), merged into `dev`), then in this repository the Privacy Policy with this spec, and last the button. No api-v1 change and no migration.

Joe, 2026-12-28: "support chat also sits in the landing page site for Q&A". On a decision card the same day Joe chose **a frame that opens on click**: the demo server runs the chat, so the site still needs no chat script; questions only, a robot check first, and a limit on what a day may cost.

## What a visitor gets

1. A button, **Ask the assistant**, in the bottom right corner of the landing page, in English, Simplified and Traditional Chinese.
2. It opens a small panel in that corner (on a phone, most of the screen) with the chat, a few questions to start with, and a line that says it is an AI and that messages go to Anthropic.
3. The robot check runs when the first question is sent. Most people see nothing of it.
4. Answers come from the same public facts as the other chats, in the visitor's language. What the facts do not say, the chat does not know; it then names support@deploybot.dev.
5. It has no tools. It cannot look at an account or a server, deploy, or send a report. For trying it points to the demo, for an own server to sign-up, for a problem in an account to Help in the console.

## Decisions

| # | Question | Proposal |
|---|---|---|
| D1 | How it opens without a script | A button with `popovertarget` and a panel with `popover`, both plain HTML, around `<iframe loading="lazy">`. Tried in Chromium on 2026-12-28: the frame is asked for only after the click. A browser that has no popovers shows a plain link to the same page instead. |
| D2 | Where the chat runs | A page `/ask` of the demo server at `demo.deploybot.dev`, from the code of the demo page's chat (bot-control-plane PR 352). It works also while the demo itself is closed. |
| D3 | Who may put it in a frame | Only `https://deploybot.dev`, and only the page `/ask` (`frame-ancestors`, no `X-Frame-Options` there). Every other page of the demo stays unframeable. The page `/ask` holds no button that changes anything. |
| D4 | Limits | One amount a day in US dollars for this chat and the demo's together, the demo server's setting `DEMO_CHAT_DAY_USD`. No limit on the number of messages or conversations. A message has at most 500 characters and an answer 600 tokens; 10 answers run at once. |
| D5 | What is kept | An ended chat for 30 days, without anything that says whose it was, unless the visitor pressed "Don't keep this chat" (Joe, 2026-12-29; bot-control-plane `docs/spec-visitor-questions.md`). Until the owner switches keeping on, nothing. The running conversation is in memory for 30 minutes after the last message, at most 500 of them. The log says that a message came, never what it said. |
| D6 | The key | The demo chat's own key and workspace, with the monthly limit of US$70 for both. No third key. The daily amount of D4 is what the two may spend together. |
| D7 | Which pages | The landing page, the two Chinese overviews, and since 2026-12-29 every docs page in the three languages (Joe: "it should be also displayed from docs page"; DD o0zt). |
| D8 | Shared parts | The button with its panel is not specific to Deploybot, so it is Product Kit's `SiteChat` (since `site/v0.5.0`), checked by `site-check` (since v0.4.0), as the film's frame is. The chat's screen, guardrail and limits are the kit's already. |
| D9 | Escape while typing (replaced by D10) | A key pressed inside a frame never reaches the page around it, so Escape closes the panel only while the focus is outside the chat. The Close button and a click outside always close it. The button goes live like this, with no script of ours, as Joe approved. Product Kit has an optional script of a few lines that closes the panel from inside too. It would change the site's rule of no script of ours, so it needs Joe's word, and it waits for Product Kit's fix for Safari's engine (DD 3hoj). |
| D10 | Size and links | Joe, 2026-12-29: "that chat box cannot be enlarged", "Chat can give links and the user can click it, then the page should change to the link", and on a decision card **"Side pane, with a small script"**. It opens small and grows to a pane beside the page. A link to this site in an answer changes the page and the chat stays open. Product Kit's `siteChatScript()` (`site/v0.7.0`) does both and also closes the panel on Escape from inside the chat. The tab remembers only whether the chat is open and its size. |
| D11 | Speaking | The frame may ask for the microphone, so a visitor can dictate where the browser offers it (Joe, 2026-12-29; DD f9dv). |

## How it is made

**bot-control-plane, `demo/`**

| Route | What it does |
|---|---|
| `GET /ask` | The page, with the header of D3. `?lang=zh-CN` or `zh-TW` picks its words. |
| `POST /demo/ask/start` | `{"turnstile": "…"}`: the robot check, then a conversation behind an HttpOnly, SameSite=Strict, `__Host-` cookie of its own. |
| `POST /demo/ask` | One message and its streamed answer, as `POST /demo/chat`. |
| `POST /demo/ask/{turn_id}/stop` | Stops the answer. |

Every POST keeps the demo's check of the page's own origin and header. The rules are a second set for the kit's guardrail (`Name: "ask"`, visitors, no tools), with the topics "what Deploybot is and does, and how to start with it". `deploybot.dev` and `demo.deploybot.dev` are one site to a browser, so the cookie works in the frame without being a third-party cookie. This conversation and a demo visit know nothing of each other.

**This repository**

- The button and panel on the three pages, with their words. The address of the frame joins `urls` in `site-check.config.mjs`.
- `AGENTS.md` and `docs/site.md` name the frame.
- Privacy Policy, in a pull request of its own that is live before the chat's key is saved, since it is wrong from the day a chat is on: "Deploybot itself calls no AI service" goes. In its place: what the chats send to Anthropic, that the visitors' chats are not kept by us, what Anthropic keeps and for how long (from its API terms as they read that day), and Cloudflare's robot check on the chat. One edit covers the console's assistant, the demo's chat and this one.

## What can go wrong

| Case | What happens |
|---|---|
| Someone uses it as a free AI | The topic check comes first, on every message, and answers off-topic ones with one line. The limits of D4 hold whatever the model does. |
| A flood of messages | The day's amount ends and both visitors' chats say so, with the support address. The site, the demo's buttons and the console do not notice. |
| A made-up or wrong answer | The chat has only the public facts and is told to say when it does not know. The line under the box says that it is an AI. About 20 real questions are tried before it opens, and the wrong ones are fixed in the facts file, which helps every agent. |
| A question that tries to make it promise something | It has no price list, no tool and no way to send anything. Nothing it says is acted on. |
| The demo server is down | The panel shows the browser's own error. The support address stays in the footer. |
| Mainland China | Cloudflare's check may not load there; the panel then shows the support address. |
| Memory on us1 (about 220 MB free) | The page is part of the demo's build and the conversations are at most a few MB. Measured before opening. |

## Turning it on

1. The pull requests are reviewed, the first with the security lens. The server release is live, still without the chat, and so is the Privacy Policy.
2. The key is saved and the demo page's chat has passed its trial.
3. About 20 real questions through `/ask`, before any link to it. Cost, delay and wrong answers are written here. Asked on 2026-12-29 with server v0.2.70: 18 questions in two chats, an answer in 1.3 to 3.5 seconds (5.8 with the start of a chat), a refusal in under one. One question was refused wrongly ("Does it back up my Postgres database?"), and a link in a Chinese answer took the words after it. bot-control-plane PR 416 answers both and goes live with the next server release; these are asked again after it. The cost shows only in the Claude Console and is not measured here.
4. Joe says yes. Then the button's pull request is merged, which puts it on the page.

Off again: revert the site's pull request, or set `DEMO_ASK=off` and deploy the demo entry again; `/ask` then shows the support address.

## Acceptance

1. The landing page loads nothing from `demo.deploybot.dev` until the button is pressed, and no script but Product Kit's `/site-chat.js` (D10).
2. Keyboard only: the button opens the panel, Escape and the Close button close it, also while the focus is in the chat, and the focus returns to the button.
3. At 390x844 and 1280x900, light and dark, in three languages: nothing scrolls sideways and the button covers no other control.
4. An off-topic question gets the one line. At the day's amount the chat rests, and so does the demo's.
5. Without a passed robot check no model is called.
6. No page but `deploybot.dev` can show `/ask` in a frame, and no page can show any other page of the demo in one.
7. No log line holds a message or the key.

## Tests

The kit's `guardrailtest` over the route; the routes without a cookie, with another conversation's cookie and from another origin; the shared daily amount; the headers of `/ask` and of every other page; the site's build and guard tests, and the panel opened in a browser.

## Changes since rev 1

- D9 is new: Escape cannot close the panel from inside the frame without a script. Rev 1 promised both "no script" and "Escape closes". It goes live without the script (2026-12-29).
- The Privacy Policy has its own pull request, because it must be live before the key and the button comes only after the trial.
- D8 names Product Kit's release.
- Rev 3: D4 and D6. Joe, 2026-12-29: "don't cap a message, just cap on like the spent", and an amount that is a setting, not a number in the code (bot-control-plane PR 423).
- Rev 4: D10 and D11 are new: the side pane, links that change the page, and dictation, with one script of Product Kit's (Joe, 2026-12-29). They replace "no script" in D1 and D9.
- D7: the button is on the docs pages too (Joe, 2026-12-29).
