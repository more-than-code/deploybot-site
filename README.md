# Deploybot

Let AI run your servers, without the keys. Ask your AI agent, and it deploys to your own servers and tells you how it went; it needs no SSH keys or cloud token. It acts as you, runs only what is in your catalog, and each server keeps its own list of what may run. People use the same controls through a web console.

Deploybot is a control plane for your own hosts: Raspberry Pis, mini PCs, VPSs and cloud VMs. A small agent on each host dials out to the Deploybot API, so hosts open no inbound ports and can sit behind NAT. When you want a service on a public HTTPS address, you turn on the edge for that host, and only then does it serve ports 80 and 443. Use the hosted service at [deploybot.dev](https://deploybot.dev/), or run it yourself from this source.

<p align="center">
  <img src="docs/images/pitch-diagram.svg" width="960" alt="People use the web console and AI agents connect over MCP as you. Deploybot acts with your project role, runs only catalog entries, and plans every change before it runs. Your servers run bot-agent and dial out, so no ports are open and the agent needs no SSH keys or cloud tokens.">
</p>

## How it keeps AI agents safe

- **Acts as you.** An MCP client signs in as you and gets your role in each project, no more.
- **Catalog only.** Only entries in your project's catalog can run: container images and programs. There are no free-form commands and no file tools. SSH sessions for an agent, and a terminal that only a person types in, each approved with a passkey every time, are released, but not open to every account yet ([how they work, and who can use them](https://deploybot.dev/docs/security#ssh)).
- **Plan, then confirm.** Every change made over MCP to what runs, or to how it is set up, first returns a plan, and nothing runs until the plan is confirmed. Your agent sends that confirmation, so the firm limits are your role, the catalog and the host allowlist.
- **Hosts dial out.** No open ports for the control channel, and no SSH keys or cloud tokens for the agent.
- **Host allowlist.** Each host keeps its own allowlist of images, projects and program commands, root-owned on the host. The server cannot change it, unless the host's owner lets organization owners and admins edit the edge, images and projects from the console.
- **Privileged steps stay with people.** Host settings, registry and GitHub logins, secret values and files, host access and who may use a domain are yours to decide. When an agent reaches one of them, it gets a one-time link to hand you. The page shows what will happen, and nothing changes until you say yes.
- **Passkeys for what matters most.** Showing a saved secret, copying secrets, replacing or moving a database, running SQL, copying an app's files and making someone an owner or admin need your passkey. **Protect a project**, and every change to it needs one; an agent asks you to unlock it for 30 minutes. [What each lock stops](https://deploybot.dev/docs/security).
- **Secrets never pass through the AI.** When an agent needs a password, a token or a file, it asks for it, and you fill it in on a one-time page in the console. Secrets are encrypted at rest, and project owners and admins can show a saved env secret again only after a passkey check. Changes made through Deploybot are recorded in an audit log.

## What else it does

- **Deploys:** **health-gated deploys** (Docker health status or HTTP/TCP checks), **automatic rollback** to the previous container when a new version fails its health check (not for first deploys, jobs or programs), **digest rollback** to an earlier image in one step, a **health policy** per service, **run, stop and restart**, and **persistent programs** that run as systemd units and survive reboot. A **failed deploy says why**: the reason, the container's final status and the end of its log are in the deploy history. The log lines there are deleted after a set time; the deploy and its result stay.
- **Images:** an **image picker** that lists registry tags newest first, **new versions in one step** (move an entry to a new image tag without rewriting its spec, from the console or MCP), and **stale version cleanup** for ghcr.io, which keeps anything running, any rollback target and the last 5 deploys.
- **Configuration:** **env sets** shared across entries and **entry secrets** (typed or generated; a generated value can be **regenerated**) for containers and programs; **managed files** and **registry logins** for containers, with **GitHub logins that stay signed in**; a **readiness check** before you deploy.
- **Networking:** **public addresses** on your own domain over HTTPS, served by a per-host edge with automatic certificates (verify a domain with a DNS TXT record, then assign the whole domain, a wildcard or a single name such as `api.example.com` to a project); **routes** with plan and confirm, client IPs from Cloudflare and no-store paths; **shared networks** let containers from different projects on one host talk, when the host's administrator offers them.
- **Databases:** scheduled, encrypted **Postgres backups** to your own S3 bucket with a weekly **restore test**, **restore** and **move** with a safety copy or a rehearsal first, and **SQL** on a project's database from the console, read-only until you allow changes. An AI agent can read a database, or propose a change, only after you approve it.
- **File copy:** copy an app's files to another of your servers. Every file is compared, and the old files stay.
- **Built-in services:** Deploybot's own web server, database jobs and file copy are listed with their state and last run, and a project can turn one off without affecting the others. Owners and admins can read the web server's log, which never lists visits.
- **Hosts:** **several new hosts** approved with one link, a **check** of what is on a host that no catalog entry made, **ports on a private network** for your other hosts, **host config files** edited, versioned and applied from the console, each apply checked by the host's own command and put back if anything fails; **host settings from the console** when the host's owner allows it; **agent upgrades** from the console or MCP, signature-checked, falling back to the previous version if the new one does not come up; **rename** hosts and **remove** revoked ones.
- **Visibility:** **host metrics** with history, **disk usage** per mount and what Docker uses and could reclaim, **processes and services** on each host, **health history** per service, and **live logs** with secrets redacted and capped at 10 MB × 3 by default. A project's owners and admins can have its containers' **old logs deleted** after 7 to 365 days; an app near the limit gets a new container and pauses for a few seconds.
- **Problems and alerts:** a **notification bell** with problems that say what to do and resolve on their own: a host that stopped reporting, a refused registry login, a failed or rolled-back deploy, and **host resource alerts** for low memory or disk and a busy CPU, with thresholds per host. New problems that need action show on any open console page, and as **desktop notifications** if you turn them on. Owners and admins can get an **email** when a host has a problem.
- **Teams:** **organizations** that own the hosts (owner, admin and member roles), created from the console, **project roles** (owner, admin, viewer), **per-entry rights** to run, stop, restart or deploy, **host access per project** at metrics or deploy level, an **account of your own** for projects you share with nobody, projects that the **whole organization can read**, **invite links** that expire, and **host approval**: a new host waits until an org admin approves it from a link.
- **For AI agents:** an **MCP server with OAuth**, [llms.txt](https://deploybot.dev/llms.txt), and the tools **`how_to`** (which tools reach a goal) and **`whats_new`**. MCP results link to the console page they concern.
- **Assistant:** ask in the console how something works or what is wrong with your servers. It sees only what you may see. It can also prepare a change, such as a deploy, a restart or new settings, and show it on a card; nothing runs until you press Confirm. Preparing changes is on trial: in the hosted service only its owner has it today, and on a server you run yourself it is off until you turn it on.
- **Console:** in English, Simplified and Traditional Chinese, on a computer or a phone. Sign in with Google, GitHub or an email address.
- **Upkeep:** new releases in the bell, a **What's new** page in the console, and an **agent update notice** when a host runs an older bot-agent.

## Get started

1. **Sign in** to the console at [console.deploybot.dev](https://console.deploybot.dev) with Google, GitHub or your email address, and create a project.
2. **Add a host.** As an owner or admin of your organization, follow the steps in the console (your organization's Hosts → Add a host) or the [install guide](https://github.com/more-than-code/bot-agent/blob/main/docs/install.md). The host prints a link; open it, on your phone or computer, and approve the host. Hosts are Linux on amd64 or arm64 with systemd; Docker is needed only for container images. An AI coding agent can do the install for you; only you approve the host.
3. **Add a catalog entry** for the program or container you want to run, then deploy it from the console.
4. **Connect your AI agent** to `https://mcp.deploybot.dev/mcp`. For example, with Claude Code:

   ```bash
   claude mcp add --transport http deploybot https://mcp.deploybot.dev/mcp
   ```

   Any MCP client with Streamable HTTP and OAuth connects the same way. See the [MCP README](https://github.com/more-than-code/bot-control-plane/blob/main/mcp/README.md) for the tools.

AI agents can read [deploybot.dev/llms.txt](https://deploybot.dev/llms.txt) for a summary written for them.

## Components

<p align="center">
  <img src="docs/images/components.svg" width="680" alt="People reach the console and AI agents reach the MCP gateway; both go through the API, the only part that writes PostgreSQL, where secrets are encrypted. On each host, bot-agent runs unprivileged and dials out to the API, so no ports are open; a root runner checks the host's own allowlist before running Docker containers or systemd units.">
</p>

| Component | What it does | Built with | Licence |
|---|---|---|---|
| [bot-agent](https://github.com/more-than-code/bot-agent) | Runs on each host, dials out, deploys catalog entries and reports metrics and health | Go, one static binary; Linux amd64/arm64, systemd | Apache-2.0 |
| [bot-control-plane](https://github.com/more-than-code/bot-control-plane) | The server side, released as one: the API ([`api/`](https://github.com/more-than-code/bot-control-plane/tree/main/api); users, projects, roles, catalog, deploys, audit; the only part that writes the database), the MCP endpoint for AI agents ([`mcp/`](https://github.com/more-than-code/bot-control-plane/tree/main/mcp)) and the web console ([`console/`](https://github.com/more-than-code/bot-control-plane/tree/main/console)) | Go, PostgreSQL with TimescaleDB; SvelteKit | AGPL-3.0-only |
| [deploybot-site](https://github.com/more-than-code/deploybot-site) (this repo) | This overview and the public site at [deploybot.dev](https://deploybot.dev/), published by Cloudflare Pages ([docs/site.md](docs/site.md)) | SvelteKit, static HTML and CSS | Apache-2.0 |

bot-control-plane and bot-agent are developed on their `dev` branch; this repo works straight on `main`.

## Self-hosting

You need a Linux server, PostgreSQL 18 with TimescaleDB, a sign-in method (a Google OAuth client or email accounts), a reverse proxy for TLS and a secrets key file. The [bot-control-plane README](https://github.com/more-than-code/bot-control-plane/blob/main/README.md) describes how to build, configure and run the server side, and bot-agent's [install guide](https://github.com/more-than-code/bot-agent/blob/main/docs/install.md) covers the hosts.

The contracts between the parts are public too: the [API](https://github.com/more-than-code/bot-control-plane/blob/main/docs/contracts/api-v1.md), [OAuth](https://github.com/more-than-code/bot-control-plane/blob/main/docs/contracts/oauth-v1.md) and [agent protocol](https://github.com/more-than-code/bot-agent/blob/dev/docs/contracts/agent-protocol-v1.md) contracts.

## Issues and questions

Open an issue in the repo of the component it concerns. If you are not sure which one, open it here.

## License

This repository is under the Apache License 2.0. See [LICENSE](LICENSE). Each component has its own licence, listed in the table above.

The Deploybot name and logo are not licensed under any code licence. Forks must use a different name.
