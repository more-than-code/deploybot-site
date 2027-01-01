<script lang="ts">
	// The landing page, in English and Chinese: what Deploybot is worth to a visitor, in the order of the ranking table
	// in docs/site.md (tests/about-page.test.ts reads it). The words are in about-en.ts and about-zh.ts.
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import BotIcon from '@lucide/svelte/icons/bot';
	import CheckIcon from '@lucide/svelte/icons/check';
	import FlagIcon from '@lucide/svelte/icons/flag';
	import HouseIcon from '@lucide/svelte/icons/house';
	import ListChecksIcon from '@lucide/svelte/icons/list-checks';
	import MessageSquareIcon from '@lucide/svelte/icons/message-square';
	import MousePointerClickIcon from '@lucide/svelte/icons/mouse-pointer-click';
	import ServerIcon from '@lucide/svelte/icons/server';
	import UsersIcon from '@lucide/svelte/icons/users';
	import XIcon from '@lucide/svelte/icons/x';
	import { ABOUT_EN, type AboutCopy, type Card } from './about-en';
	import { DOCS_PATH } from './links';
	import HeroPicture from './HeroPicture.svelte';
	import { PitchVideo } from '@more-than-code/product-kit-site';
	import { FILM } from './film';
	import DigitRain from './DigitRain.svelte';

	let { copy = ABOUT_EN }: { copy?: AboutCopy } = $props();

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	// Closer sides on a phone, so Get started and Try the demo stay on one row.
	const button = `inline-flex min-h-12 items-center gap-2 rounded-lg px-3.5 font-semibold sm:px-6 ${focus}`;
	const primaryButton = `fx-jumpy bg-primary text-primary-foreground hover:bg-primary/80 ${button}`;
	const outlineButton = `fx-jumpy border-input hover:bg-muted border ${button}`;
	const demoButton = `fx-jumpy fx-shine relative border-primary text-primary bg-primary/10 hover:bg-primary/20 border-2 ${button}`;
	const linkClass = `text-fx rounded-sm underline underline-offset-4 ${focus}`;
	const h2 = 'fx-heavy fx-title mt-5';
	const section = 'fx-enter py-14 sm:py-20';
	const card = 'bg-card/80 border-r border-b p-5 sm:p-7';
	const cards = 'mt-10 grid border-t border-l';
	// One picture for each step and each kind of visitor, in the order of the copy: a server, a list, a chat; a home, a team.
	const stepIcons = [ServerIcon, ListChecksIcon, MessageSquareIcon];
	const fitIcons = [HouseIcon, UsersIcon];
	const picture = 'bg-background mb-5 flex h-28 flex-col justify-center gap-2 border p-3 font-mono text-sm sm:h-32';

	const limitLists = $derived([
		{ ...copy.limits.can, icon: CheckIcon, colour: 'text-status-up' },
		{ ...copy.limits.cannot, icon: XIcon, colour: 'text-status-down' }
	]);

	// The headline as the letters the page types: words that never break inside, each letter with its place in the order.
	// English splits at its spaces; Chinese keeps the parts the copy gives.
	const headline = $derived(copy.title.join(''));
	const typed = $derived.by(() => {
		const spaced = copy.title.length === 1;
		const words = spaced ? (copy.title[0] ?? '').split(' ') : copy.title;
		let index = 0;
		const out = words.map((word) => [...word].map((letter) => ({ letter, index: index++ })));
		return { words: out, spaced, count: index };
	});
	const strip = $derived([copy.value.ship.title, copy.value.secret.title, copy.value.rollback.title, copy.value.limits.title]);
	const pad = (n: number) => String(n).padStart(2, '0');
	// The numbered sections this page really has; the Chinese pages have one more.
	const numbered = $derived(['value', 'how-it-works', 'fit', ...(copy.region ? ['region'] : []), 'limits', 'source', 'start']);
</script>

{#snippet status(good: boolean, name: string, state: string)}
	<span class="flex items-center gap-2">
		<span class={['size-2 shrink-0', good ? 'bg-status-up' : 'bg-status-down']}></span>
		{name}<span class="text-muted-foreground ml-auto text-right">{state}</span>
	</span>
{/snippet}

{#snippet box(item: Card)}
	<div class="bg-background border p-4">
		<p class="font-semibold">{item.title}</p>
		<p class="text-muted-foreground text-sm">{item.body}</p>
	</div>
{/snippet}

{#snippet arrow(label: string)}
	<div class="text-muted-foreground flex flex-col items-center gap-2 font-mono text-xs">
		{label}
		<span class="flex w-full items-center justify-center">
			<span class="fx-trace max-md:hidden"></span>
			<ArrowRightIcon class="text-fx size-5 shrink-0 max-md:rotate-90" />
		</span>
	</div>
{/snippet}

{#snippet label(id: string)}
	<p class="fx-eyebrow" aria-hidden="true">{pad(numbered.indexOf(id) + 1)} / {pad(numbered.length)}</p>
{/snippet}

<!-- Get started never stands without the demo beside it (docs/site.md, "Landing page sections"). -->
{#snippet startAndDemo()}
	<a class={primaryButton} href={copy.start.href}><FlagIcon class="size-5 shrink-0" />{copy.start.text}</a>
	<!-- The Live tag hangs over the button's edge, so it stands beside the link: the jump hides strips of the link. -->
	<span class="relative inline-flex">
		<a class={demoButton} href={copy.demo.href}>
			<MousePointerClickIcon class="size-5 shrink-0" />
			<span class="grid leading-tight">{copy.demo.text} <span class="text-foreground text-xs font-medium">{copy.demo.note}</span></span>
		</a>
		<span class="fx-live bg-background text-status-up border-status-up pointer-events-none absolute -top-5 -right-2 rounded-full border px-2 py-1 text-xs leading-none">{copy.demo.live}</span>
	</span>
{/snippet}

<DigitRain />

<section class="pt-6 pb-8 sm:pt-8" aria-labelledby="hero-title">
	<p class="fx-eyebrow">{copy.needs}</p>
	<h1 id="hero-title" class="fx-heavy fx-typed mt-4" aria-label={headline}>
		<span aria-hidden="true"
			>{#each typed.words as word, at (at)}<span class="whitespace-nowrap"
					>{#each word as { letter, index } (index)}<b
							class={[index === typed.count - 1 && /[.。]/.test(letter) && 'stop', index % 7 === 3 && 'flick', 'inline-block']}
							style="--i: {index}">{letter}</b
						>{/each}{#if at === typed.words.length - 1}<i style="--i: {typed.count}"></i>{/if}</span
				>{#if at < typed.words.length - 1}{#if typed.spaced}{' '}{:else}<wbr />{/if}{/if}{/each}</span
		>
	</h1>
	<p class="text-muted-foreground mt-4 max-w-4xl text-lg">
		{copy.pitch}
	</p>
	<div class="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-3">
		{@render startAndDemo()}
		<a class={outlineButton} href={copy.agent.href}><BotIcon class="size-5 shrink-0" />{copy.agent.text}</a>
	</div>
	<div class="mt-5">{#if copy.picture}<HeroPicture picture={copy.picture} />{:else}<PitchVideo player="/video/player" cover={FILM.cover} title={FILM.title} length={FILM.length} words={FILM.words} />{/if}</div>
	<div class="fx-strip mt-8" aria-hidden="true">
		<div>
			{#each [0, 1, 2, 3] as copyOf (copyOf)}{#each strip as words (words)}<span data-words={words}></span>{/each}{/each}
		</div>
	</div>
	<p class="fx-pause-row text-muted-foreground mt-1 flex justify-end text-sm">
		<label class={['inline-flex min-h-11 cursor-pointer items-center gap-2', focus.replaceAll('focus-visible:', 'has-focus-visible:')]}
			><input type="checkbox" class="fx-pause accent-primary size-4" />{copy.pause}</label
		>
	</p>
</section>

<section id="value" class={section} aria-labelledby="value-title">
	{@render label('value')}
	<h2 id="value-title" class={h2}>{copy.value.title}</h2>
	<div class={[cards, 'sm:grid-cols-2']}>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span class="bg-primary text-primary-foreground self-end px-3 py-1.5">{copy.value.ship.ask}</span>
				<span class="bg-muted self-start px-3 py-1.5">{copy.value.ship.done}</span>
			</div>
			<h3 class="text-xl font-semibold">{copy.value.ship.title}</h3>
			<p class="text-muted-foreground mt-2">
				{copy.value.ship.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span>{copy.value.secret.label}</span>
				<span class="border-input border px-3 py-1.5 tracking-widest">••••••••••••</span>
			</div>
			<h3 class="text-xl font-semibold">{copy.value.secret.title}</h3>
			<p class="text-muted-foreground mt-2">
				{copy.value.secret.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(false, copy.value.rollback.bad, '2:14')}
				{@render status(true, copy.value.rollback.good, '2:15')}
			</div>
			<h3 class="text-xl font-semibold">{copy.value.rollback.title}</h3>
			<p class="text-muted-foreground mt-2">
				{copy.value.rollback.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(true, 'my-website', copy.value.limits.on)}
				{@render status(false, 'unknown-app', copy.value.limits.off)}
			</div>
			<h3 class="text-xl font-semibold">{copy.value.limits.title}</h3>
			<p class="text-muted-foreground mt-2">
				{copy.value.limits.body}
			</p>
		</div>
	</div>
	<p class="text-muted-foreground mt-3 text-sm">{copy.value.note}</p>
</section>

<section id="how-it-works" class={section} aria-labelledby="how-it-works-title">
	{@render label('how-it-works')}
	<h2 id="how-it-works-title" class={h2}>{copy.how.title}</h2>
	<ol class="mt-10 border-b" role="list">
		{#each copy.how.steps as step, index (step.title)}
			{@const Icon = stepIcons[index]}
			<li class="grid gap-x-8 gap-y-2 border-t py-6 md:grid-cols-[4rem_1fr_1.3fr] md:items-center">
				<Icon class="text-fx size-8" strokeWidth={1.5} />
				<h3 class="text-2xl font-semibold tracking-tight">{step.title}</h3>
				<p class="text-muted-foreground">{step.body}</p>
			</li>
		{/each}
	</ol>
	<div
		class="bg-card/80 mt-10 grid items-center gap-3 border p-4 text-center md:grid-cols-[1fr_8rem_1fr_8rem_1fr] md:p-8"
		role="img"
		aria-label={copy.how.picture.label}
	>
		<div class="grid gap-3">
			{@render box(copy.how.picture.agent)}
			{@render box(copy.how.picture.browser)}
		</div>
		{@render arrow(copy.how.picture.signedIn)}
		<div class="bg-primary text-primary-foreground px-3 py-8">
			<p class="fx-heavy text-2xl">Deploybot</p>
			<p class="mt-1 text-sm">{copy.how.picture.middle}</p>
		</div>
		{@render arrow(copy.how.picture.runs)}
		{@render box(copy.how.picture.servers)}
	</div>
</section>

<section id="fit" class={section} aria-labelledby="fit-title">
	{@render label('fit')}
	<h2 id="fit-title" class={h2}>{copy.fit.title}</h2>
	<div class={[cards, 'sm:grid-cols-2']}>
		{#each copy.fit.cards as audience, index (audience.title)}
			{@const Icon = fitIcons[index]}
			<div class={card}>
				<Icon class="text-fx size-8" strokeWidth={1.5} />
				<h3 class="mt-3 text-xl font-semibold">{audience.title}</h3>
				<p class="text-muted-foreground mt-2">{audience.body}</p>
			</div>
		{/each}
	</div>
	<p class="text-muted-foreground mt-5 max-w-2xl">
		{copy.fit.note}
	</p>
	<p class="text-muted-foreground mt-3 max-w-2xl">
		{copy.fit.tested}
		<a class={[linkClass, 'inline-block']} href="{DOCS_PATH}#systems">{copy.fit.testedLink}</a>
	</p>
</section>

{#if copy.region}
	<section id="region" class={section} aria-labelledby="region-title">
		{@render label('region')}
		<h2 id="region-title" class={h2}>{copy.region.title}</h2>
		<p class="text-muted-foreground mt-5 max-w-2xl">{copy.region.note}</p>
		<div class={[cards, 'sm:grid-cols-2']}>
			{#each copy.region.cards as item (item.title)}
				<div class={card}>
					<h3 class="text-xl font-semibold">{item.title}</h3>
					<p class="text-muted-foreground mt-2">{item.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-2"><a class={[linkClass, 'inline-flex min-h-11 items-center']} href={copy.region.link.href}>{copy.region.link.text}</a></p>
	</section>
{/if}

<section id="limits" class={section} aria-labelledby="limits-title">
	{@render label('limits')}
	<h2 id="limits-title" class={h2}>{copy.limits.title}</h2>
	<div class={[cards, 'sm:grid-cols-2']}>
		{#each limitLists as list (list.title)}
			<div class={card}>
				<h3 class="text-xl font-semibold">{list.title}</h3>
				<ul class="mt-4 grid gap-3" role="list">
					{#each list.items as item (item)}
						<li class="flex gap-2.5">
							<list.icon class={['mt-0.5 size-5 shrink-0', list.colour]} aria-hidden="true" />{item}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
	<p class="mt-6 max-w-2xl text-lg">
		{copy.limits.lock.text}
		<a class={linkClass} href={copy.limits.lock.link.href}>{copy.limits.lock.link.text}</a>
	</p>
	<p class="mt-2"><a class={[linkClass, 'inline-flex min-h-11 items-center']} href="{DOCS_PATH}#safety">{copy.limits.link}</a></p>
</section>

<section id="source" class={section} aria-labelledby="source-title">
	{@render label('source')}
	<h2 id="source-title" class={h2}>{copy.source.title}</h2>
	<p class="text-muted-foreground mt-6 max-w-2xl text-lg">
		{copy.source.body}
		<a class={linkClass} href="{DOCS_PATH}#parts">{copy.source.link}</a>
	</p>
</section>

<section id="start" class="fx-enter mt-10 overflow-clip border-t pt-14 sm:pt-20" aria-labelledby="start-title">
	{@render label('start')}
	<h2 id="start-title" class={h2}>{copy.closing.title}</h2>
	<p class="text-muted-foreground mt-5 text-lg">{copy.closing.body}</p>
	<div class="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-3">{@render startAndDemo()}</div>
	<div class="fx-bars mt-14" aria-hidden="true"></div>
	<p class="fx-heavy fx-wordmark mt-8" aria-hidden="true">Deploybot</p>
</section>
