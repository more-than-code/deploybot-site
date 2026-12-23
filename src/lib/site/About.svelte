<script lang="ts">
	// The landing page: what Deploybot is worth to a visitor, in the order of the ranking table in docs/site.md
	// (tests/about-page.test.ts reads it). No commands, addresses or part names here: those are on /docs.
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CheckIcon from '@lucide/svelte/icons/check';
	import XIcon from '@lucide/svelte/icons/x';
	import { DOCS_PATH } from './links';
	import PitchVideo from './PitchVideo.svelte';

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const button = `inline-flex min-h-11 items-center rounded-lg px-4 font-medium ${focus}`;
	const primaryButton = `bg-primary text-primary-foreground hover:bg-primary/80 ${button}`;
	const outlineButton = `bg-background hover:bg-muted border ${button}`;
	const linkClass = `text-primary rounded-sm underline underline-offset-4 ${focus}`;
	const h2 = 'text-2xl font-semibold tracking-tight sm:text-3xl';
	const card = 'rounded-xl border p-5';
	const picture = 'bg-card mb-4 flex h-28 flex-col justify-center gap-2 rounded-lg p-3 text-sm sm:h-32';

	const steps = [
		{
			title: 'Add a server',
			body: 'At home or in the cloud. You approve it from your phone, and it needs no open door to the internet.'
		},
		{ title: 'Choose what may run', body: 'List the apps you want on it. Anything else is refused.' },
		{
			title: 'Ask your agent',
			body: 'Deploy, restart or go back to an earlier version from your chat, or do it yourself in the browser.'
		}
	];

	const audiences = [
		{
			title: 'You, with a server at home or in the cloud',
			body: 'Hand the deploy work to your agent, and keep the server to yourself.'
		},
		{
			title: 'A small team that shares servers',
			body: 'Each person and each project gets only the access it needs, with a record of every change.'
		}
	];

	const limits = [
		{
			title: 'It can',
			icon: CheckIcon,
			colour: 'text-status-up',
			items: [
				'Deploy, restart, stop and roll back your apps',
				'Read their logs and health to find a problem',
				'Ask you for a password or a file it needs'
			]
		},
		{
			title: "It can't",
			icon: XIcon,
			colour: 'text-status-down',
			items: [
				'Open a command line on your server',
				'See your passwords',
				"Change a server's limits, or do more than your own role allows"
			]
		}
	];
</script>

{#snippet actions()}
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={primaryButton} href="{DOCS_PATH}#start">Get started</a>
		<a class={outlineButton} href="{DOCS_PATH}#agent">Connect your AI agent</a>
	</div>
{/snippet}

{#snippet status(good: boolean, name: string, state: string)}
	<span class="flex items-center gap-2">
		<span class={['size-2.5 shrink-0 rounded-full', good ? 'bg-status-up' : 'bg-status-down']}></span>
		{name}<span class="text-muted-foreground ml-auto text-right">{state}</span>
	</span>
{/snippet}

{#snippet box(name: string, note: string)}
	<div class="bg-background rounded-lg border p-3">
		<p class="font-semibold">{name}</p>
		<p class="text-muted-foreground text-sm">{note}</p>
	</div>
{/snippet}

{#snippet arrow(label: string)}
	<div class="text-muted-foreground flex flex-col items-center gap-1 text-sm">
		{label}
		<ArrowRightIcon class="text-primary size-6 max-md:rotate-90" />
	</div>
{/snippet}

<section class="pt-8 pb-8 sm:pt-14" aria-labelledby="hero-title">
	<h1 id="hero-title" class="max-w-[18ch] text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
		Let AI run your servers, without the keys.
	</h1>
	<p class="text-muted-foreground mt-4 max-w-2xl text-lg">
		Your AI agent already writes the code. With Deploybot it can ship it too: it deploys to your own servers when you
		ask, and never holds your server keys.
	</p>
	{@render actions()}
	<div class="mt-9"><PitchVideo /></div>
</section>

<section id="value" class="py-8" aria-labelledby="value-title">
	<h2 id="value-title" class={h2}>What Deploybot does for you</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span class="bg-primary text-primary-foreground self-end rounded-lg px-3 py-1.5">Ship the new version.</span>
				<span class="bg-muted self-start rounded-lg px-3 py-1.5">Done. It is live and healthy.</span>
			</div>
			<h3 class="text-lg font-semibold">Ship by asking</h3>
			<p class="text-muted-foreground mt-1">
				Ask your agent for the new version. It deploys it to your server and tells you how it went.
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span>Database password</span>
				<span class="bg-background border-input rounded-lg border px-3 py-1.5 tracking-widest">••••••••••••</span>
			</div>
			<h3 class="text-lg font-semibold">Your passwords stay with you</h3>
			<p class="text-muted-foreground mt-1">
				When your agent needs one, you type it on a private page. The chat never sees it.
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(false, 'New version: not healthy', '2:14')}
				{@render status(true, 'Last good version: back', '2:15')}
			</div>
			<h3 class="text-lg font-semibold">A bad release undoes itself</h3>
			<p class="text-muted-foreground mt-1">
				If a new version fails its health check, the last good one comes back, even while you sleep.
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(true, 'my-website', 'on the list, runs')}
				{@render status(false, 'unknown-app', 'not on it, refused')}
			</div>
			<h3 class="text-lg font-semibold">Each server sets its own limits</h3>
			<p class="text-muted-foreground mt-1">
				Every server keeps a list of what may run on it. Your agent can't change that list.
			</p>
		</div>
	</div>
	<p class="text-muted-foreground mt-2 text-sm">Illustrative interface.</p>
</section>

<section id="how-it-works" class="py-8" aria-labelledby="how-it-works-title">
	<h2 id="how-it-works-title" class={h2}>How it works</h2>
	<ol class="mt-5 grid gap-4 md:grid-cols-3" role="list">
		{#each steps as step, index (step.title)}
			<li class={card}>
				<span
					class="bg-primary text-primary-foreground grid size-8 place-items-center rounded-full font-semibold"
					aria-hidden="true">{index + 1}</span
				>
				<h3 class="mt-3 text-lg font-semibold">{step.title}</h3>
				<p class="text-muted-foreground mt-1">{step.body}</p>
			</li>
		{/each}
	</ol>
	<div
		class="bg-card mt-4 grid items-center gap-3 rounded-xl p-4 text-center md:grid-cols-[1fr_6rem_1fr_6rem_1fr] md:p-6"
		role="img"
		aria-label="You work in your AI agent or your browser. Both sign in to Deploybot as you. Deploybot runs the apps on your list on your own servers."
	>
		<div class="grid gap-3">
			{@render box('Your AI agent', 'you ask in chat')}
			{@render box('Your browser', 'you see and decide')}
		</div>
		{@render arrow('signed in as you')}
		<div class="bg-primary text-primary-foreground rounded-lg px-3 py-6">
			<p class="font-semibold">Deploybot</p>
			<p class="text-sm">checks your role and your list</p>
		</div>
		{@render arrow('runs your apps')}
		{@render box('Your servers', 'home server, VPS, cloud')}
	</div>
</section>

<section id="fit" class="py-8" aria-labelledby="fit-title">
	<h2 id="fit-title" class={h2}>Who it is for</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		{#each audiences as audience (audience.title)}
			<div class={card}>
				<h3 class="text-lg font-semibold">{audience.title}</h3>
				<p class="text-muted-foreground mt-1">{audience.body}</p>
			</div>
		{/each}
	</div>
	<p class="text-muted-foreground mt-4 max-w-2xl">
		It suits you best when your app is already packaged as a container image. Deploybot runs what you have built; it does
		not build your code.
	</p>
</section>

<section id="limits" class="py-8" aria-labelledby="limits-title">
	<h2 id="limits-title" class={h2}>What your agent can and can't do</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		{#each limits as list (list.title)}
			<div class={card}>
				<h3 class="text-lg font-semibold">{list.title}</h3>
				<ul class="mt-3 grid gap-2.5" role="list">
					{#each list.items as item (item)}
						<li class="flex gap-2.5">
							<list.icon class={['mt-0.5 size-5 shrink-0', list.colour]} aria-hidden="true" />{item}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
	<p class="mt-2"><a class={[linkClass, 'inline-flex min-h-11 items-center']} href="{DOCS_PATH}#safety">How Deploybot keeps this safe</a></p>
</section>

<section id="source" class="py-8" aria-labelledby="source-title">
	<h2 id="source-title" class={h2}>Open source</h2>
	<p class="text-muted-foreground mt-3 max-w-2xl">
		Use the hosted service, or run all of Deploybot on your own server. The code is public, so you can check what it does.
		<a class={linkClass} href="{DOCS_PATH}#parts">See the parts and how to host it</a>
	</p>
</section>

<section id="start" class="bg-card mt-8 rounded-xl p-6 sm:p-8" aria-labelledby="start-title">
	<h2 id="start-title" class={h2}>Start with one server</h2>
	<p class="text-muted-foreground mt-2">Add a server, choose one app, and ask your agent to deploy it.</p>
	{@render actions()}
</section>
