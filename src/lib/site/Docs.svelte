<script lang="ts">
	// Docs (/docs): the basics that the landing page leaves out. The full documentation stays in the repos on GitHub;
	// this page links to it and never copies it.
	import ComponentsDiagram from './ComponentsDiagram.svelte';
	import {
		API_CONTRACT_URL,
		APP_REPO_URL,
		CHANGELOG_URL,
		FEATURES_URL,
		INSTALL_GUIDE_URL,
		LLMS_PROMPT,
		MCP_GUIDE_URL,
		MCP_URL,
		REPO_URL,
		SECURITY_PATH,
		SERVER_GUIDE_URL,
		SIGN_IN_URL
	} from './links';
	import { TESTED_AGENT, TESTED_SETUP, TESTED_STEPS, TESTED_SUMMARY, TESTED_SYSTEMS } from './tested-systems';

	const linkClass =
		'text-primary rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const section = 'border-t py-7';
	const h2 = 'text-2xl font-semibold tracking-tight';
	const text = 'mt-3 max-w-2xl';
	const cell = 'py-1.5 pr-2 align-top last:pr-0 sm:pr-4';
	// No script on the site, so a click selects the whole line (select-all) instead of a copy button.
	const codeBlock = 'bg-muted mt-2 max-w-2xl rounded-lg px-3 py-2.5 font-mono text-sm wrap-anywhere whitespace-pre-wrap select-all';

	const contents = [
		{ id: 'start', title: 'Get started' },
		{ id: 'agent', title: 'Connect your agent' },
		{ id: 'safety', title: 'Safety' },
		{ id: 'features', title: 'Features' },
		{ id: 'systems', title: 'Tested Linux systems' },
		{ id: 'parts', title: 'Parts and self-hosting' },
		{ id: 'more', title: 'Full documentation' }
	];

	type Row = { term: string; text: string; href?: string };
	const safety: Row[] = [
		{ term: 'Acts as you', text: 'The agent gets your role in each project, no more. There is no shell tool and no file tool.' },
		{ term: 'Catalog', text: "Only entries in your project's catalog can run." },
		{
			term: 'Host allowlist',
			text: "Each host has its own root-owned list of allowed images, projects and commands. Agents can't change it."
		},
		{ term: 'Plan, then confirm', text: 'Every change over MCP is a plan first. Nothing runs until the plan is confirmed.' },
		{ term: 'Secrets', text: 'You fill them in on a one-time page. They are encrypted, and MCP tools never return them.' },
		{ term: 'Rollback', text: "When a container's new version fails its health check, the previous one comes back, unless you turned that off. A first deploy, a job or a systemd program has no automatic rollback." },
		{ term: 'Protected projects', text: "On a project you protect, no change goes through without a person's passkey. An agent asks you each time, and gets 30 minutes." },
		{ term: 'Audit log', text: 'Changes made through Deploybot are recorded with who made them.' }
	];
	const features: Row[] = [
		{ term: 'Deploys', text: 'Health checks, automatic rollback for containers, and systemd programs' },
		{ term: 'Configuration', text: 'Env sets, secrets, managed files, registry logins' },
		{ term: 'Networking', text: 'Your own domain over HTTPS, shared networks between projects' },
		{ term: 'Visibility', text: 'Host metrics, processes, health history, live logs' },
		{ term: 'Teams', text: 'Organizations, project roles, rights per entry, invite links' }
	];
	const guides: Row[] = [
		{ term: 'Install a host', href: INSTALL_GUIDE_URL, text: 'Install, allowlist, upgrades and troubleshooting' },
		{ term: 'MCP server', href: MCP_GUIDE_URL, text: 'Sign-in and every tool' },
		{ term: 'Host the server', href: SERVER_GUIDE_URL, text: 'Build, configure and run it yourself' },
		{ term: 'API reference', href: API_CONTRACT_URL, text: 'Every endpoint' },
		{ term: 'Release notes', href: CHANGELOG_URL, text: 'What changed in each version' }
	];
</script>

{#snippet external(href: string, label: string)}<a class={linkClass} {href} rel="noopener noreferrer" target="_blank"
		>{label}<span class="sr-only">{' (opens in a new tab)'}</span></a
	>{/snippet}

{#snippet rows(list: Row[])}
	<dl class="mt-4 grid gap-x-5 sm:grid-cols-[12rem_1fr] sm:gap-y-3">
		{#each list as row (row.term)}
			<dt class="font-semibold">
				{#if row.href}{@render external(row.href, row.term)}{:else}{row.term}{/if}
			</dt>
			<dd class="text-muted-foreground max-sm:mb-3">{row.text}</dd>
		{/each}
	</dl>
{/snippet}

<div class="pt-8 pb-6 sm:pt-12">
	<h1 class="text-4xl font-semibold tracking-tight">Docs</h1>
	<p class="text-muted-foreground mt-3 max-w-2xl text-lg">
		The basics to get started. The full documentation is on GitHub, next to the code.
	</p>
	<nav class="mt-4 flex flex-wrap gap-x-5" aria-label="On this page">
		{#each contents as entry (entry.id)}
			<a class={[linkClass, 'inline-flex min-h-11 items-center']} href="#{entry.id}">{entry.title}</a>
		{/each}
	</nav>
</div>

<section id="start" class={section} aria-labelledby="start-title">
	<h2 id="start-title" class={h2}>Get started</h2>
	<ol class="mt-3 max-w-2xl list-decimal space-y-2.5 pl-5">
		<li><a class={linkClass} href={SIGN_IN_URL}>Sign in to the console</a> and create a project.</li>
		<li>
			Add a host: a Linux machine (amd64 or arm64, with systemd). The console gives you the command, and you approve the
			host from the link it prints. {@render external(INSTALL_GUIDE_URL, 'Full install guide')}
		</li>
		<li>Add a catalog entry: the container image or program you want to run.</li>
		<li>Deploy it from the console, or connect your agent and ask.</li>
	</ol>
</section>

<section id="agent" class={section} aria-labelledby="agent-title">
	<h2 id="agent-title" class={h2}>Connect your agent</h2>
	<p class={text}>
		Paste this into your agent's chat. It reads a <a class={linkClass} href="/llms.txt">guide written for agents</a> and helps
		you with the rest.
	</p>
	<pre class={codeBlock}><code>{LLMS_PROMPT}</code></pre>
	<p class="mt-5 max-w-2xl">
		Or add the MCP server yourself. It uses Streamable HTTP, and your agent signs in as you in the browser. Without a
		browser, use <code class="font-mono text-sm">deploybot login</code>.
	</p>
	<pre class={codeBlock}><code>{MCP_URL}</code></pre>
	<p class="mt-3">{@render external(MCP_GUIDE_URL, 'MCP setup and tool reference')}</p>
</section>

<section id="safety" class={section} aria-labelledby="safety-title">
	<h2 id="safety-title" class={h2}>How it stays safe</h2>
	{@render rows(safety)}
	<p class="mt-5 max-w-2xl">
		<a class={linkClass} href={SECURITY_PATH}>Security layers and getting back in</a>: what each lock stops, how to protect a
		project, and what to do when you lose your passkeys.
	</p>
</section>

<section id="features" class={section} aria-labelledby="features-title">
	<h2 id="features-title" class={h2}>Features</h2>
	{@render rows(features)}
	<p class="mt-4">{@render external(FEATURES_URL, 'Every feature, on GitHub')}</p>
</section>

<section id="systems" class={section} aria-labelledby="systems-title">
	<h2 id="systems-title" class={h2}>Tested Linux systems</h2>
	<p class={text}>Results for bot-agent {TESTED_AGENT}, the part that runs on each host, from December 2026.</p>
	<table class="mt-4 w-full max-w-2xl border-collapse text-left text-sm">
		<thead>
			<tr class="border-b">
				{#each ['System', 'AMD64', 'ARM64'] as name (name)}<th class={[cell, 'font-semibold']} scope="col">{name}</th>{/each}
			</tr>
		</thead>
		<tbody>
			{#each TESTED_SUMMARY as row (row.system)}
				<tr class="border-b">
					<th class={[cell, 'font-medium']} scope="row">{row.system}</th>
					{#each [row.amd64, row.arm64] as verdict, index (index)}
						<td class={[cell, verdict === 'Not tested' && 'text-muted-foreground whitespace-nowrap']}>{verdict}</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
	<p class="mt-3 max-w-2xl text-sm">
		"By upgrade" means that {TESTED_AGENT} replaced 0.2.25 on that system; it was not installed from nothing. With SELinux on and Docker
		installed, as on AlmaLinux and SUSE, install {TESTED_AGENT} or later: 0.2.25 does not start there.
	</p>
	<details class="mt-2">
		<summary class={[linkClass, 'min-h-11 w-fit cursor-pointer content-center']}>Every step, and what was not tested</summary>
		<p class="mt-2 max-w-2xl text-sm">
			We tested bot-agent 0.2.25 and {TESTED_AGENT} on 25 and 26 December 2026, on cloud machines with 2 cores and 4 GB of memory.
			On ARM64, {TESTED_AGENT} was installed from nothing on all four systems and passed every step except Upgrade, which was not
			tested there.
		</p>
		<p class="mt-2 max-w-2xl text-sm">
			The table is for AMD64 (x86_64). Its lower rows name the version that passed each step. The versions in its upper rows were
			the same on ARM64.
		</p>
		<!-- Fits a 390 px phone; a narrower one scrolls the table, not the page. -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="mt-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring" role="region" aria-label="Every step" tabindex="0">
			<table class="w-full border-collapse text-left text-xs sm:text-sm">
				<thead>
					<tr class="border-b align-bottom">
						<td class={cell}></td>
						{#each TESTED_SYSTEMS as name (name)}<th class={[cell, 'font-semibold']} scope="col">{name}</th>{/each}
					</tr>
				</thead>
				{#each [TESTED_SETUP, TESTED_STEPS] as group, index (index)}
					<tbody class={index === 0 ? 'text-muted-foreground border-b' : ''}>
						{#each group as row (row.label)}
							<tr class={index === 1 ? 'border-b' : ''}>
								<th class={[cell, 'font-medium']} scope="row">{row.label}</th>
								{#each TESTED_SYSTEMS as name (name)}
									{@const { text: value, note } = row.cells[name]}
									<td class={[cell, value === 'Not tested' && 'text-muted-foreground']}
										>{value}{#if note}<sup class="ml-0.5"><span class="sr-only">{" note "}</span>{note}</sup>{/if}</td
									>
								{/each}
							</tr>
						{/each}
					</tbody>
				{/each}
			</table>
		</div>
		<ol class="text-muted-foreground mt-3 max-w-2xl list-decimal space-y-1 pl-5 text-sm">
			<li>For this test, 0.2.25 was installed with a test build of the newer installer.</li>
			<li>Also passed with a test build of 0.2.26, not with the released 0.2.26.</li>
		</ol>
		<ul class="mt-4 max-w-2xl list-disc space-y-1 pl-5 text-sm">
			<li>
				New install: the installer's steps, then approved in the console and shown as online. On AlmaLinux and SUSE on
				AMD64, an earlier test install was removed first.
			</li>
			<li>
				Upgrade: from 0.2.25, started from Deploybot. The running container was not restarted. {TESTED_AGENT} listed the disks of all four
				correctly.
			</li>
			<li>Container: deployed from Deploybot, with a port, a volume and a health check.</li>
			<li>Program and config file: start, stop, logs and file changes, run on the host and not from the console.</li>
			<li>
				Also not tested yet: Red Hat Enterprise Linux, CentOS Stream, Rocky Linux and Fedora, and other versions of
				the four systems above.
			</li>
		</ul>
	</details>
</section>

<section id="parts" class={section} aria-labelledby="parts-title">
	<h2 id="parts-title" class={h2}>Parts and self-hosting</h2>
	<p class={text}>
		Two repositories hold everything: {@render external(REPO_URL('bot-agent'), 'bot-agent')} runs on each host (Apache-2.0),
		and {@render external(APP_REPO_URL, 'bot-control-plane')} is the API, MCP server and console (AGPL-3.0-only). To host it
		yourself you need a Linux server, PostgreSQL 18 with TimescaleDB, a sign-in method (a Google OAuth client or email accounts),
		a TLS reverse proxy and a secrets key file.
	</p>
	<div class="mt-5"><ComponentsDiagram /></div>
	<p class="text-muted-foreground mt-4 max-w-2xl text-sm">
		The Deploybot name and logo are not licensed under any code licence; forks must use a different name.
	</p>
</section>

<section id="more" class={section} aria-labelledby="more-title">
	<h2 id="more-title" class={h2}>Full documentation on GitHub</h2>
	{@render rows(guides)}
</section>
