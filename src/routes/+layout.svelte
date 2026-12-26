<script lang="ts">
	// The site layout: the family Site header (its record is in docs/site.md, "Header"), footer with the guide and legal
	// links and the date the site's content last changed (from git history, scripts/site-updated.mjs).
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { LanguageLinks } from '@more-than-code/product-kit-web/i18n';
	import GitHubIcon from '$lib/site/GitHubIcon.svelte';
	import { APP_REPO_URL, DOCS_PATH, DD_WORKER_GUIDE_PATH, GITHUB_URL, SECURITY_PATH, SIGN_IN_URL, SUPPORT_EMAIL, ZH_CN_INSTALL_PATH, ZH_CN_PATH, ZH_CN_SECURITY_PATH, ZH_TW_INSTALL_PATH, ZH_TW_PATH, ZH_TW_SECURITY_PATH } from '$lib/site/links';
	import { SITE_UPDATED } from '$lib/site/updated';

	let { children, data }: { children: Snippet; data?: { lang?: 'en' | 'zh-cn' | 'zh-tw'; kind?: 'install' | 'security'; path?: string } } = $props();

	const lang = $derived(data?.lang ?? 'en');
	const updatedText = $derived(
		new Date(`${SITE_UPDATED}T00:00:00Z`).toLocaleDateString({ en: 'en-GB', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[lang], {
			day: 'numeric',
			month: lang === 'en' ? 'short' : 'long',
			year: 'numeric',
			timeZone: 'UTC'
		})
	);

	const EN = {
		home: '/',
		skip: 'Skip to content',
		main: 'Main',
		language: 'Language',
		site: 'Site',
		newTab: ' (opens in a new tab)',
		nav: [{ text: 'Docs', href: DOCS_PATH }],
		menu: 'Menu',
		github: 'Deploybot on GitHub',
		signIn: 'Sign in',
		docs: 'Docs',
		security: { text: 'Security', href: SECURITY_PATH },
		llms: 'llms.txt (guide for AI agents)',
		worker: 'Guide: Defect Drainer worker',
		privacy: 'Privacy',
		terms: 'Terms',
		source: 'Site source',
		updated: 'Updated'
	};
	const CN: typeof EN = {
		home: ZH_CN_PATH,
		skip: '跳到正文',
		main: '主导航',
		language: '语言',
		site: '网站链接',
		newTab: '（在新标签页打开）',
		nav: [
			{ text: '在中国大陆使用', href: `${ZH_CN_PATH}#region-title` },
			{ text: '安装指南', href: ZH_CN_INSTALL_PATH }
		],
		menu: '菜单',
		github: 'Deploybot on GitHub',
		signIn: '登录',
		docs: '文档（英文）',
		security: { text: '安全', href: ZH_CN_SECURITY_PATH },
		llms: 'llms.txt（给 AI agent 的指南，英文）',
		worker: 'Defect Drainer worker 指南（英文）',
		privacy: '隐私政策（英文）',
		terms: '服务条款（英文）',
		source: '网站源码',
		updated: '更新于'
	};
	const TW: typeof EN = {
		home: ZH_TW_PATH,
		skip: '跳到主要內容',
		main: '主選單',
		language: '語言',
		site: '網站連結',
		newTab: '（在新分頁開啟）',
		nav: [
			{ text: '開始之前', href: `${ZH_TW_PATH}#region-title` },
			{ text: '安裝指南', href: ZH_TW_INSTALL_PATH }
		],
		menu: '選單',
		github: 'Deploybot on GitHub',
		signIn: '登入',
		docs: '文件（英文）',
		security: { text: '安全', href: ZH_TW_SECURITY_PATH },
		llms: 'llms.txt（給 AI agent 的指南，英文）',
		worker: 'Defect Drainer worker 指南（英文）',
		privacy: '隱私權政策（英文）',
		terms: '服務條款（英文）',
		source: '網站原始碼',
		updated: '更新於'
	};
	const t = $derived({ en: EN, 'zh-cn': CN, 'zh-tw': TW }[lang]);
	const tags = { en: 'en', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
	// This page in each language, or the nearest page that language has; the current language is this page itself.
	const languages = $derived(
		[
			{ id: tags.en, label: 'English', href: data?.kind === 'security' ? SECURITY_PATH : '/' },
			{ id: tags['zh-cn'], label: '简体中文', href: { install: ZH_CN_INSTALL_PATH, security: ZH_CN_SECURITY_PATH, none: ZH_CN_PATH }[data?.kind ?? 'none'] },
			{ id: tags['zh-tw'], label: '繁體中文', href: { install: ZH_TW_INSTALL_PATH, security: ZH_TW_SECURITY_PATH, none: ZH_TW_PATH }[data?.kind ?? 'none'] }
		].map((l) => (l.id === tags[lang] ? { ...l, href: data?.path ?? l.href } : l))
	);

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	// The phone boundary is 640 px: above it the links are in the row, at or below it in the Menu.
	const rowLink = `hover:text-primary inline-flex min-h-11 items-center gap-2 rounded-sm whitespace-nowrap max-[641px]:hidden ${focus}`;
	const menuLink = `flex min-h-12 items-center gap-2 rounded-sm font-medium ${focus}`;
	const link =
		'inline-flex items-center rounded-sm underline underline-offset-4 max-[641px]:min-h-11 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
</script>

<a
	class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
	href="#content">{t.skip}</a
>
<div class="flex min-h-dvh flex-col">
	<!-- At 640 px and below the row stays at the top; Menu is a <details>, so it needs no JavaScript. -->
	<header class="bg-background relative border-b max-[641px]:sticky max-[641px]:top-0 max-[641px]:z-20">
		<nav class="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-4" aria-label={t.main}>
			<a class={['flex min-h-11 min-w-0 items-center rounded-sm', focus]} href={t.home} aria-label="Deploybot">
				<img src="/brand/lockup-light.svg" alt="" class="h-7 w-auto max-[359px]:h-6 dark:hidden" />
				<img src="/brand/lockup-dark.svg" alt="" class="hidden h-7 w-auto max-[359px]:h-6 dark:block" />
			</a>
			<!-- The Chinese row is longer: closer together just above the phone boundary, so it does not squeeze the logo. -->
			<div class={['flex items-center gap-2', lang === 'en' ? 'min-[641px]:gap-5' : 'min-[641px]:gap-1.5 min-[705px]:gap-5']}>
				{#each t.nav as item (item.href)}
					<a class={rowLink} href={item.href}>{item.text}</a>
				{/each}
				<a class={rowLink} href={APP_REPO_URL} aria-label={t.github}><GitHubIcon class="size-5" />GitHub</a>
				<LanguageLinks {languages} current={tags[lang]} label={t.language} class="max-[641px]:hidden" />
				<a
					class={[
						'bg-primary text-primary-foreground hover:bg-primary/80 inline-flex min-h-11 shrink-0 items-center rounded-lg px-4 font-medium max-[359px]:px-3',
						focus
					]}
					href={SIGN_IN_URL}>{t.signIn}</a
				>
				<details class="min-[641px]:hidden">
					<summary
						class={[
							'border-input flex min-h-11 cursor-pointer list-none items-center rounded-lg border px-3 font-medium max-[359px]:px-2.5 [&::-webkit-details-marker]:hidden',
							focus
						]}>{t.menu}</summary
					>
					<div class="bg-background absolute inset-x-0 top-full border-b px-4 py-2">
						<ul class="divide-y" role="list">
							{#each t.nav as item (item.href)}
								<li><a class={menuLink} href={item.href}>{item.text}</a></li>
							{/each}
							<li><a class={menuLink} href={APP_REPO_URL} aria-label={t.github}><GitHubIcon class="size-5" />GitHub</a></li>
						</ul>
						<ul class="flex flex-wrap gap-x-5 border-t" role="list" aria-label={t.language}>
							{#each languages as l (l.id)}
								<li>
									<a
										class={[menuLink, 'aria-[current]:text-primary']}
										href={l.href}
										lang={l.id}
										hreflang={l.id}
										aria-current={l.id === tags[lang] ? 'page' : undefined}>{l.label}</a
									>
								</li>
							{/each}
						</ul>
					</div>
				</details>
			</div>
		</nav>
	</header>
	<main id="content" class="mx-auto w-full max-w-5xl min-w-0 flex-1 px-4 pb-12">
		{@render children()}
	</main>
	<footer class="text-muted-foreground mx-auto w-[calc(100%-2rem)] max-w-[62rem] border-t py-6 text-sm">
		<nav class="flex flex-wrap gap-x-5 gap-y-2 max-[641px]:gap-y-0" aria-label={t.site}>
			<a class={link} href={DOCS_PATH}>{t.docs}</a>
			<a class={link} href={t.security.href}>{t.security.text}</a>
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
