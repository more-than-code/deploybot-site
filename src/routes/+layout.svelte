<script lang="ts">
	// The site layout: header with the lockup, section links, GitHub and Sign in (not on the About page, whose
	// Get started goes to the same console page, Joe 2026-12-05); a link to the other language; footer with the guide and legal links
	// and the date the site's content last changed (from git history, scripts/site-updated.mjs).
	import '../app.css';
	import type { Snippet } from 'svelte';
	import GitHubIcon from '$lib/site/GitHubIcon.svelte';
	import { APP_REPO_URL, DD_WORKER_GUIDE_PATH, GITHUB_URL, SIGN_IN_URL, SUPPORT_EMAIL, ZH_INSTALL_PATH, ZH_PATH } from '$lib/site/links';
	import { SITE_UPDATED } from '$lib/site/updated';

	let { children, data }: { children: Snippet; data?: { home?: boolean; zh?: boolean } } = $props();

	const updatedText = $derived(
		new Date(`${SITE_UPDATED}T00:00:00Z`).toLocaleDateString(data?.zh ? 'zh-CN' : 'en-GB', {
			day: 'numeric',
			month: data?.zh ? 'long' : 'short',
			year: 'numeric',
			timeZone: 'UTC'
		})
	);

	// phone: the one section link a phone header has room for, and only on the overview pages (no Sign in there).
	const EN = {
		home: '/',
		skip: 'Skip to content',
		main: 'Main',
		site: 'Site',
		newTab: ' (opens in a new tab)',
		nav: [
			{ text: 'See it in action', href: '/#visual-title', phone: false },
			{ text: 'Use cases', href: '/#uses-title', phone: true },
			{ text: 'Compare', href: '/#compare-title', phone: false }
		],
		other: { text: '中文', href: ZH_PATH, lang: 'zh-CN' },
		signIn: 'Sign in',
		llms: 'llms.txt (guide for AI agents)',
		worker: 'Guide: Defect Drainer worker',
		privacy: 'Privacy',
		terms: 'Terms',
		source: 'Site source',
		updated: 'Updated'
	};
	const ZH: typeof EN = {
		home: ZH_PATH,
		skip: '跳到正文',
		main: '主导航',
		site: '网站链接',
		newTab: '（在新标签页打开）',
		nav: [
			{ text: '在中国大陆使用', href: `${ZH_PATH}#china-title`, phone: false },
			{ text: '安装指南', href: ZH_INSTALL_PATH, phone: false }
		],
		other: { text: 'English', href: '/', lang: 'en' },
		signIn: '登录',
		llms: 'llms.txt（给 AI agent 的指南，英文）',
		worker: 'Defect Drainer worker 指南（英文）',
		privacy: '隐私政策（英文）',
		terms: '服务条款（英文）',
		source: '网站源码',
		updated: '更新于'
	};
	const t = $derived(data?.zh ? ZH : EN);

	// Same link style as the app-shell footer and the sign-in line.
	const navLink =
		'text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const link =
		'rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
</script>

<a
	class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
	href="#content">{t.skip}</a
>
<div class="mx-auto flex min-h-dvh w-full min-w-0 max-w-5xl flex-col px-4">
	<header class="flex items-center justify-between gap-3 py-4">
		<a
			class="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			href={t.home}
			aria-label="Deploybot"
		>
			<img src="/brand/lockup-light.svg" alt="" class="h-6 w-auto dark:hidden" />
			<img src="/brand/lockup-dark.svg" alt="" class="hidden h-6 w-auto dark:block" />
		</a>
		<nav class="flex items-center gap-x-4 text-sm sm:gap-x-5" aria-label={t.main}>
			{#each t.nav as item (item.href)}
				<a class={[navLink, !(item.phone && data?.home) && 'max-sm:hidden']} href={item.href}>{item.text}</a>
			{/each}
			<a class={navLink} href={APP_REPO_URL} rel="noopener noreferrer" target="_blank"
				><GitHubIcon class="size-4" />GitHub<span class="sr-only">{t.newTab}</span></a
			>
			<a class={navLink} href={t.other.href} hreflang={t.other.lang} lang={t.other.lang}>{t.other.text}</a>
			{#if !data?.home}
				<a
					class="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-9 shrink-0 items-center rounded-lg px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					href={SIGN_IN_URL}>{t.signIn}</a
				>
			{/if}
		</nav>
	</header>
	<main id="content" class="min-w-0 flex-1 pb-12">
		{@render children()}
	</main>
	<footer class="text-muted-foreground border-t py-6 text-sm">
		<nav class="flex flex-wrap gap-x-5 gap-y-2" aria-label={t.site}>
			<a class={link} href="/llms.txt">{t.llms}</a>
			<a class={link} href={DD_WORKER_GUIDE_PATH}>{t.worker}</a>
			<a class={link} href="/privacy">{t.privacy}</a>
			<a class={link} href="/terms">{t.terms}</a>
			<a class={link} href={GITHUB_URL} rel="noopener noreferrer" target="_blank"
				>{t.source}<span class="sr-only">{t.newTab}</span></a
			>
			<a class={link} href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a>
		</nav>
		<p class="mt-3">{t.updated} <time datetime={SITE_UPDATED}>{updatedText}</time></p>
	</footer>
</div>
