<script lang="ts">
	// The site layout: header with the lockup, section links, GitHub and Sign in (not on the About page, whose
	// Get started goes to the same console page, Joe 2026-12-05); footer with the legal links
	// and the date the site's content last changed (from git history, scripts/site-updated.mjs).
	import '../app.css';
	import type { Snippet } from 'svelte';
	import CirclePlayIcon from '@lucide/svelte/icons/circle-play';
	import LightbulbIcon from '@lucide/svelte/icons/lightbulb';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import ScaleIcon from '@lucide/svelte/icons/scale';
	import GitHubIcon from '$lib/site/GitHubIcon.svelte';
	import { GITHUB_URL, SIGN_IN_URL, SUPPORT_EMAIL } from '$lib/site/links';
	import { SITE_UPDATED } from '$lib/site/updated';

	const updatedText = new Date(`${SITE_UPDATED}T00:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	});

	let { children, data }: { children: Snippet; data?: { home?: boolean } } = $props();

	// Same link style as the app-shell footer and the sign-in line.
	const navLink =
		'text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const link =
		'rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
</script>

<a
	class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
	href="#content">Skip to content</a
>
<div class="mx-auto flex min-h-dvh w-full min-w-0 max-w-5xl flex-col px-4">
	<header class="flex items-center justify-between gap-3 py-4">
		<a
			class="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			href="/"
			aria-label="Deploybot"
		>
			<img src="/brand/lockup-light.svg" alt="" class="h-6 w-auto dark:hidden" />
			<img src="/brand/lockup-dark.svg" alt="" class="hidden h-6 w-auto dark:block" />
		</a>
		<nav class="flex items-center gap-x-4 text-sm sm:gap-x-5" aria-label="Main">
			<a class={`${navLink} max-sm:hidden`} href="/#visual-title"
				><CirclePlayIcon class="size-4" aria-hidden="true" />See it in action</a
			>
			<a class={navLink} href="/#uses-title"
				><LightbulbIcon class="size-4" aria-hidden="true" />Use cases</a
			>
			<a class={`${navLink} max-sm:hidden`} href="/#compare-title"
				><ScaleIcon class="size-4" aria-hidden="true" />Compare</a
			>
			<a class={navLink} href={GITHUB_URL} rel="noopener noreferrer" target="_blank"
				><GitHubIcon class="size-4" />GitHub<span class="sr-only">{' (opens in a new tab)'}</span></a
			>
			{#if !data?.home}
				<a
					class="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-9 shrink-0 items-center rounded-lg px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					href={SIGN_IN_URL}><LogInIcon class="mr-1.5 size-4" aria-hidden="true" />Sign in</a
				>
			{/if}
		</nav>
	</header>
	<main id="content" class="min-w-0 flex-1 pb-12">
		{@render children()}
	</main>
	<footer class="text-muted-foreground border-t py-6 text-sm">
		<nav class="flex flex-wrap gap-x-5 gap-y-2" aria-label="Site">
			<a class={link} href="/llms.txt">llms.txt (guide for AI agents)</a>
			<a class={link} href="/privacy">Privacy</a>
			<a class={link} href="/terms">Terms</a>
			<a class={link} href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a>
		</nav>
		<p class="mt-3">Updated <time datetime={SITE_UPDATED}>{updatedText}</time></p>
	</footer>
</div>
