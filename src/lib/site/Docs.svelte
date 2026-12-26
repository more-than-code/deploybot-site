<script lang="ts">
	// Docs (/docs): the basics that the landing page leaves out. The full documentation stays in the repos on GitHub;
	// this page links to it and never copies it.
	// It is made to be understood at a glance (docs/site.md, "Docs"): a flow, an icon row or a tile before a paragraph.
	import type { Component, Snippet } from 'svelte';
	import ActivityIcon from '@lucide/svelte/icons/activity';
	import BlocksIcon from '@lucide/svelte/icons/blocks';
	import BotIcon from '@lucide/svelte/icons/bot';
	import CheckIcon from '@lucide/svelte/icons/check';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import CircleDashedIcon from '@lucide/svelte/icons/circle-dashed';
	import DatabaseIcon from '@lucide/svelte/icons/database';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import FlagIcon from '@lucide/svelte/icons/flag';
	import GlobeIcon from '@lucide/svelte/icons/globe';
	import HandIcon from '@lucide/svelte/icons/hand';
	import HistoryIcon from '@lucide/svelte/icons/history';
	import KeyIcon from '@lucide/svelte/icons/key';
	import LayoutGridIcon from '@lucide/svelte/icons/layout-grid';
	import LibraryIcon from '@lucide/svelte/icons/library';
	import LockIcon from '@lucide/svelte/icons/lock';
	import MonitorIcon from '@lucide/svelte/icons/monitor';
	import RocketIcon from '@lucide/svelte/icons/rocket';
	import ServerIcon from '@lucide/svelte/icons/server';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import SlidersIcon from '@lucide/svelte/icons/sliders-horizontal';
	import SquarePlayIcon from '@lucide/svelte/icons/square-play';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import UndoIcon from '@lucide/svelte/icons/undo-2';
	import UsersIcon from '@lucide/svelte/icons/users';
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
	import { TESTED_AGENT, TESTED_SETUP, TESTED_SUMMARY, TESTED_SYSTEMS } from './tested-systems';

	const linkClass =
		'text-primary rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const section = 'border-t py-9';
	const h2 = 'text-2xl font-semibold tracking-tight';
	const h3 = 'text-lg font-semibold';
	const text = 'mt-3 max-w-2xl';
	const tile = 'bg-card min-w-0 rounded-lg border p-4';
	// A list of tiles; on a phone, one box with a line between the rows, which is much shorter.
	const tiles = 'mt-4 grid max-sm:divide-y max-sm:rounded-lg max-sm:border sm:grid-cols-2 sm:gap-3 lg:grid-cols-3';
	const tileRow = 'min-w-0 px-4 py-3 sm:bg-card sm:rounded-lg sm:border sm:py-4';
	const cell = 'py-1.5 pr-2 align-top last:pr-0 sm:pr-4';
	// No script on the site, so a click selects the whole line (select-all) instead of a copy button.
	const codeBlock = 'bg-muted mt-3 rounded-lg px-3 py-2.5 font-mono text-sm wrap-anywhere whitespace-pre-wrap select-all';

	type Icon = Component<{ class?: string }>;
	const contents: { id: string; title: string; icon: Icon }[] = [
		{ id: 'start', title: 'Get started', icon: FlagIcon },
		{ id: 'agent', title: 'Connect agent', icon: BotIcon },
		{ id: 'safety', title: 'Safety', icon: ShieldCheckIcon },
		{ id: 'features', title: 'Features', icon: LayoutGridIcon },
		{ id: 'systems', title: 'Tested systems', icon: ServerIcon },
		{ id: 'parts', title: 'Self-hosting', icon: BlocksIcon },
		{ id: 'more', title: 'Full docs', icon: LibraryIcon }
	];

	// What an agent may touch. The five things, their order and their icons are the ones Product Kit's approval pages
	// use (`ApprovalTouches`), so an icon means the same here and there: never use one of these five for anything else.
	const touches: { name: string; icon: Icon; asks: boolean; text: string }[] = [
		{ name: 'Access', icon: KeyIcon, asks: true, text: 'Which project may use which host.' },
		{ name: 'Host files', icon: FileTextIcon, asks: true, text: "The host's own list of what may run on it." },
		{ name: 'Programs', icon: SquarePlayIcon, asks: false, text: 'Deploy, restart, stop and roll back what is in your catalog.' },
		{ name: 'Secrets', icon: LockIcon, asks: true, text: 'You fill them in on a one-time page. They are encrypted, and MCP tools never return them.' },
		{ name: 'Data', icon: DatabaseIcon, asks: true, text: 'Restoring or moving a database. Backups you set up run without asking.' }
	];
	// The checks a change passes, in the order they happen.
	const gates: Row[] = [
		{ term: 'Your role', text: 'The agent gets your role in each project, no more.' },
		{ term: 'Your passkey', text: 'On a project you protect, your agent asks you each time. You approve with your passkey, for 30 minutes.' },
		{ term: 'The catalog', text: "Only entries in your project's catalog can run." },
		{ term: 'The plan', text: 'Nothing runs until the plan is confirmed. Your agent sends the confirmation.' },
		{
			term: "The host's list",
			text: "Each host has its own root-owned list of allowed images, projects and commands. Agents can't change it."
		}
	];

	type Row = { term: string; text: string; href?: string };
	const features: (Row & { icon: Icon })[] = [
		{ term: 'Deploys', icon: RocketIcon, text: 'Health checks, automatic rollback for containers, and systemd programs' },
		{ term: 'Configuration', icon: SlidersIcon, text: 'Env sets, secrets, managed files, registry logins' },
		{ term: 'Networking', icon: GlobeIcon, text: 'Your own domain over HTTPS, shared networks between projects' },
		{ term: 'Visibility', icon: ActivityIcon, text: 'Host metrics, processes, health history, live logs' },
		{ term: 'Databases', icon: DatabaseIcon, text: 'Postgres backups to your own S3 bucket, restore tests, restore and move' },
		{ term: 'Teams', icon: UsersIcon, text: 'Organizations, project roles, rights per entry, invite links' }
	];
	const selfHost = [
		'A Linux server',
		'PostgreSQL 18 with TimescaleDB',
		'A sign-in method: a Google OAuth client or email accounts',
		'A TLS reverse proxy',
		'A secrets key file'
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

{#snippet heading(id: string, title: string)}
	{@const Icon = contents.find((entry) => entry.id === id)?.icon}
	<h2 id="{id}-title" class={[h2, 'flex items-center gap-2.5']}>
		{#if Icon}<Icon class="text-primary size-6 shrink-0" />{/if}{title}
	</h2>
{/snippet}

<!-- A number on the line that joins the steps: across from lg up, down the left side below it. -->
{#snippet node(label: string, last: boolean)}
	{#if !last}
		<span class="bg-border absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 lg:top-4 lg:right-0 lg:bottom-auto lg:left-8 lg:h-px lg:w-auto lg:translate-x-0" aria-hidden="true"></span>
	{/if}
	<span class="bg-primary text-primary-foreground relative flex size-8 items-center justify-center rounded-full text-sm font-semibold" aria-hidden="true">{label}</span>
{/snippet}

{#snippet where(Icon: Icon, label: string)}
	<p class="text-muted-foreground mt-1 flex items-center gap-1.5 text-sm"><Icon class="size-4 shrink-0" />{label}</p>
{/snippet}

<div class="pt-8 pb-6 sm:pt-12">
	<h1 class="text-4xl font-semibold tracking-tight">Docs</h1>
	<p class="text-muted-foreground mt-3 max-w-2xl text-lg">
		The basics to get started. The full documentation is on GitHub, next to the code.
	</p>
	<nav class="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" aria-label="On this page">
		{#each contents as entry (entry.id)}
			<a
				class="hover:bg-muted flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				href="#{entry.id}"><entry.icon class="text-primary size-4 shrink-0" />{entry.title}</a
			>
		{/each}
	</nav>
</div>

<section id="start" class={section} aria-labelledby="start-title">
	{@render heading('start', 'Get started')}
	{#snippet step(n: number, title: string, Icon: Icon, place: string, words: Snippet)}
		<li class="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-6 last:pb-0 lg:block lg:pr-6 lg:pb-0">
			{@render node(String(n), n === 4)}
			<div class="lg:mt-3">
				<h3 class={h3}>{title}</h3>
				{@render where(Icon, place)}
				<p class="mt-2">{@render words()}</p>
			</div>
		</li>
	{/snippet}
	<ol class="mt-5 grid lg:grid-cols-4" role="list">
		{#snippet project()}<a class={linkClass} href={SIGN_IN_URL}>Sign in to the console</a> and create a project.{/snippet}
		{@render step(1, 'Create a project', MonitorIcon, 'In the console', project)}
		{#snippet host()}Run the command from the console on a Linux machine (amd64 or arm64, with systemd). Then approve the host from the
			link it prints. {@render external(INSTALL_GUIDE_URL, 'Full install guide')}{/snippet}
		{@render step(2, 'Add a host', ServerIcon, 'On the machine', host)}
		{#snippet entry()}Add a catalog entry: the container image or program you want to run.{/snippet}
		{@render step(3, 'Choose what to run', MonitorIcon, 'In the console', entry)}
		{#snippet deploy()}Press Deploy, or <a class={linkClass} href="/docs#agent">connect your agent</a> and ask.{/snippet}
		{@render step(4, 'Deploy it', BotIcon, 'In the console or your chat', deploy)}
	</ol>
</section>

<section id="agent" class={section} aria-labelledby="agent-title">
	{@render heading('agent', 'Connect your agent')}
	<p class={text}>Two ways. Either way, your agent signs in as you.</p>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="bg-card border-primary min-w-0 rounded-lg border-2 p-4">
			<h3 class={[h3, 'flex flex-wrap items-center gap-2']}>
				Paste one line<span class="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">Easiest</span>
			</h3>
			<p class="mt-1">
				Paste this into your agent's chat. It reads a <a class={linkClass} href="/llms.txt">guide written for agents</a> and
				helps you with the rest.
			</p>
			<pre class={codeBlock}><code>{LLMS_PROMPT}</code></pre>
		</div>
		<div class={tile}>
			<h3 class={h3}>Add the MCP server yourself</h3>
			<p class="mt-1">
				It uses Streamable HTTP, and you sign in with your browser. Without a browser, use
				<code class="font-mono text-sm">deploybot login</code>.
			</p>
			<pre class={codeBlock}><code>{MCP_URL}</code></pre>
			<p class="mt-3">{@render external(MCP_GUIDE_URL, 'MCP setup and tool reference')}</p>
		</div>
	</div>
</section>

<section id="safety" class={section} aria-labelledby="safety-title">
	{@render heading('safety', 'How it stays safe')}

	<h3 class={[h3, 'mt-5']}>What your agent can touch</h3>
	<ul class="mt-3 divide-y rounded-lg border" role="list">
		{#each touches as item (item.name)}
			<li class="grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 gap-y-1 p-3 sm:grid-cols-[2.5rem_7rem_8rem_1fr]">
				<span
					class={['flex size-10 items-center justify-center rounded-md border', item.asks ? 'text-warning bg-warning/10 border-warning/40' : 'text-success bg-success/10 border-success/40']}
					aria-hidden="true"><item.icon class="size-5" /></span
				>
				<span class="font-semibold">{item.name}</span>
				<span class="flex items-center gap-1.5 text-sm font-medium">
					{#if item.asks}<HandIcon class="text-warning size-5 shrink-0" />Asks you{:else}<CircleCheckIcon
							class="text-success size-5 shrink-0"
						/>Can do{/if}
				</span>
				<span class="text-muted-foreground max-sm:col-span-2 max-sm:col-start-2">{item.text}</span>
			</li>
		{/each}
	</ul>
	<p class="text-muted-foreground mt-3 max-w-2xl">
		When it asks, you get a link and decide on a console page. There is no shell tool and no file tool.
	</p>

	<h3 class={[h3, 'mt-8']}>What a change to your apps must pass</h3>
	<ol class="mt-4 grid lg:grid-cols-[repeat(5,1fr)_auto]" role="list">
		{#each gates as gate, index (gate.term)}
			<li class="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-5 lg:block lg:pr-5 lg:pb-0">
				{@render node(String(index + 1), false)}
				<div class="lg:mt-3">
					<p class="font-semibold">{gate.term}</p>
					<p class="text-muted-foreground mt-1">{gate.text}</p>
				</div>
			</li>
		{/each}
		<li class="grid grid-cols-[2rem_1fr] items-center gap-x-4 lg:block">
			<span class="bg-success text-background flex size-8 items-center justify-center rounded-full" aria-hidden="true"
				><CheckIcon class="size-5" /></span
			>
			<p class="font-semibold lg:mt-3">It runs</p>
		</li>
	</ol>
	<p class="mt-5 max-w-2xl">
		<a class={linkClass} href={SECURITY_PATH}>Security layers and getting back in</a>: what each lock stops, how to protect a
		project, and what to do when you lose your passkeys.
	</p>
	<div class="mt-6 grid gap-4 md:grid-cols-2">
		<div class={[tile, 'flex gap-3']}>
			<UndoIcon class="text-primary mt-0.5 size-5 shrink-0" />
			<div>
				<p class="font-semibold">A bad version goes back</p>
				<p class="text-muted-foreground mt-1">
					When a container's new version fails its health check, the previous one comes back, unless you turned that off. A first
					deploy, a job or a systemd program has no automatic rollback.
				</p>
			</div>
		</div>
		<div class={[tile, 'flex gap-3']}>
			<HistoryIcon class="text-primary mt-0.5 size-5 shrink-0" />
			<div>
				<p class="font-semibold">Changes are on record</p>
				<p class="text-muted-foreground mt-1">Changes made through Deploybot are recorded with who made them.</p>
			</div>
		</div>
	</div>
</section>

<section id="features" class={section} aria-labelledby="features-title">
	{@render heading('features', 'Features')}
	<ul class={tiles} role="list">
		{#each features as item (item.term)}
			<li class={[tileRow, 'flex gap-3']}>
				<item.icon class="text-primary mt-0.5 size-5 shrink-0" />
				<div>
					<h3 class="font-semibold">{item.term}</h3>
					<p class="text-muted-foreground mt-1">{item.text}</p>
				</div>
			</li>
		{/each}
	</ul>
	<p class="mt-4">{@render external(FEATURES_URL, 'Every feature, on GitHub')}</p>
</section>

<section id="systems" class={section} aria-labelledby="systems-title">
	{@render heading('systems', 'Tested Linux systems')}
	<p class={text}>The version of bot-agent, the part that runs on each host, that works on each system. Tested in December 2026.</p>
	<table class="mt-4 w-full max-w-2xl border-collapse text-left text-sm">
		<thead>
			<tr class="border-b">
				{#each ['System', 'AMD64', 'ARM64'] as name (name)}<th class={[cell, 'font-semibold']} scope="col">{name}</th>{/each}
			</tr>
		</thead>
		<tbody>
			{#each TESTED_SUMMARY as row (row.system)}
				<tr class={[!row.limits && 'border-b']}>
					<th class={[cell, 'font-medium']} scope="row">{row.system}</th>
					{#each [row.amd64, row.arm64] as verdict, index (index)}
						<td class={[cell, verdict === 'Not tested' && 'text-muted-foreground whitespace-nowrap']}>
							<span class="flex items-center gap-1.5"
								>{#if verdict === 'Not tested'}<CircleDashedIcon class="size-4 shrink-0" />{:else if row.limits}<TriangleAlertIcon
										class="text-warning size-4 shrink-0"
									/>{:else}<CircleCheckIcon class="text-success size-4 shrink-0" />{/if}{verdict}</span
							>
						</td>
					{/each}
				</tr>
				{#if row.limits}
					<tr class="border-b">
						<td class="pb-2" colspan="3">
							<span class="text-warning bg-warning/10 border-warning/40 block w-fit rounded-md border px-2 py-1"
								>With SELinux on, these don't work yet: {row.limits.join(' and ')}</span
							>
						</td>
					</tr>
				{/if}
			{/each}
		</tbody>
	</table>
	<p class="mt-3 max-w-2xl text-sm">
		With SELinux on and Docker installed, as on AlmaLinux and SUSE, install {TESTED_AGENT} or later.
	</p>
	<details class="mt-2">
		<summary class={[linkClass, 'min-h-11 w-fit cursor-pointer content-center']}>What was tested, and what was not</summary>
		<p class="mt-2 max-w-2xl text-sm">
			We tested on 25 and 26 December 2026, on AMD64 (x86_64) and ARM64 cloud machines with 2 cores and 4 GB of memory, with these
			versions:
		</p>
		<!-- Fits a 390 px phone; a narrower one scrolls the table, not the page. -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="mt-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring" role="region" aria-label="Versions on the test machines" tabindex="0">
			<table class="w-full border-collapse text-left text-xs sm:text-sm">
				<thead>
					<tr class="border-b align-bottom">
						<td class={cell}></td>
						{#each TESTED_SYSTEMS as name (name)}<th class={[cell, 'font-semibold']} scope="col">{name}</th>{/each}
					</tr>
				</thead>
				<tbody>
					{#each TESTED_SETUP as row (row.label)}
						<tr class="border-b">
							<th class={[cell, 'font-medium']} scope="row">{row.label}</th>
							{#each row.cells as value, index (index)}<td class={cell}>{value}</td>{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<ul class="mt-4 max-w-2xl list-disc space-y-1 pl-5 text-sm">
			<li>On every machine, bot-agent {TESTED_AGENT} was online in Deploybot, listed the disks, and started and stopped a program.</li>
			<li>
				On ARM64, and on AlmaLinux and SUSE on AMD64, we also installed it on a machine that had no bot-agent, deployed a container
				from Deploybot with a port, a volume and a health check, and changed a config file.
			</li>
			<li>On Ubuntu and Debian on AMD64, those three steps have not been run with {TESTED_AGENT} yet.</li>
			<li>Programs and config files were tested on the host, not from the console.</li>
			<li>
				Web addresses, and files that Deploybot mounts into a container, were not part of these tests on any system. We found
				later that neither works with {TESTED_AGENT} on AlmaLinux and SUSE with SELinux on.
			</li>
			<li>
				Also not tested yet: Red Hat Enterprise Linux, CentOS Stream, Rocky Linux and Fedora, and other versions of
				the four systems above.
			</li>
		</ul>
	</details>
</section>

<section id="parts" class={section} aria-labelledby="parts-title">
	{@render heading('parts', 'Parts and self-hosting')}
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class={tile}>
			<h3 class={h3}>{@render external(APP_REPO_URL, 'bot-control-plane')}</h3>
			{@render where(MonitorIcon, 'Hosted by us, or on your own server')}
			<p class="mt-2">The API, MCP server and console. Licence: AGPL-3.0-only.</p>
		</div>
		<div class={tile}>
			<h3 class={h3}>{@render external(REPO_URL('bot-agent'), 'bot-agent')}</h3>
			{@render where(ServerIcon, 'On each host')}
			<p class="mt-2">Connects the host and runs your entries. Licence: Apache-2.0.</p>
		</div>
	</div>
	<div class="mt-5"><ComponentsDiagram /></div>
	<h3 class={[h3, 'mt-6']}>To host it yourself, you need</h3>
	<ul class="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2" role="list">
		{#each selfHost as need (need)}
			<li class="flex gap-2.5"><CheckIcon class="text-primary mt-0.5 size-5 shrink-0" />{need}</li>
		{/each}
	</ul>
	<p class="text-muted-foreground mt-5 max-w-2xl text-sm">
		The Deploybot name and logo are not licensed under any code licence; forks must use a different name.
	</p>
</section>

<section id="more" class={section} aria-labelledby="more-title">
	{@render heading('more', 'Full documentation on GitHub')}
	<ul class={tiles} role="list">
		{#each guides as guide (guide.term)}
			<li class={[tileRow, 'hover:bg-muted relative']}>
				<!-- The link covers the whole tile. -->
				<a class={[linkClass, 'font-semibold after:absolute after:inset-0']} href={guide.href} rel="noopener noreferrer" target="_blank"
					>{guide.term}<span class="sr-only">{' (opens in a new tab)'}</span></a
				>
				<p class="text-muted-foreground mt-1">{guide.text}</p>
			</li>
		{/each}
	</ul>
</section>
