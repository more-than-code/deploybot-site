<script lang="ts">
	// The landing page, in English and Chinese: what Deploybot is worth to a visitor, in the order of the ranking table
	// in docs/site.md (tests/about-page.test.ts reads it). The words are in about-en.ts and about-zh.ts.
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CheckIcon from '@lucide/svelte/icons/check';
	import XIcon from '@lucide/svelte/icons/x';
	import { ABOUT_EN, type AboutCopy, type Card } from './about-en';
	import { DOCS_PATH } from './links';
	import HeroPicture from './HeroPicture.svelte';
	import PitchVideo from './PitchVideo.svelte';

	let { copy = ABOUT_EN }: { copy?: AboutCopy } = $props();

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const button = `inline-flex min-h-11 items-center rounded-lg px-4 font-medium ${focus}`;
	const primaryButton = `bg-primary text-primary-foreground hover:bg-primary/80 ${button}`;
	const outlineButton = `bg-background hover:bg-muted border ${button}`;
	const linkClass = `text-primary rounded-sm underline underline-offset-4 ${focus}`;
	const h2 = 'text-2xl font-semibold tracking-tight sm:text-3xl';
	const card = 'rounded-xl border p-5';
	const picture = 'bg-card mb-4 flex h-28 flex-col justify-center gap-2 rounded-lg p-3 text-sm sm:h-32';

	const limitLists = $derived([
		{ ...copy.limits.can, icon: CheckIcon, colour: 'text-status-up' },
		{ ...copy.limits.cannot, icon: XIcon, colour: 'text-status-down' }
	]);
</script>

{#snippet status(good: boolean, name: string, state: string)}
	<span class="flex items-center gap-2">
		<span class={['size-2.5 shrink-0 rounded-full', good ? 'bg-status-up' : 'bg-status-down']}></span>
		{name}<span class="text-muted-foreground ml-auto text-right">{state}</span>
	</span>
{/snippet}

{#snippet box(item: Card)}
	<div class="bg-background rounded-lg border p-3">
		<p class="font-semibold">{item.title}</p>
		<p class="text-muted-foreground text-sm">{item.body}</p>
	</div>
{/snippet}

{#snippet arrow(label: string)}
	<div class="text-muted-foreground flex flex-col items-center gap-1 text-sm">
		{label}
		<ArrowRightIcon class="text-primary size-6 max-md:rotate-90" />
	</div>
{/snippet}

<section class="pt-8 pb-8 sm:pt-14" aria-labelledby="hero-title">
	<h1
		id="hero-title"
		class={['text-4xl font-semibold tracking-tight text-balance max-lg:max-w-[18ch] sm:text-5xl', copy.title.length > 1 && 'leading-snug sm:leading-snug']}
	>
		{#if copy.title.length === 1}{copy.title[0]}{:else}{#each copy.title as part (part)}<span class="whitespace-nowrap">{part}</span><wbr />{/each}{/if}
	</h1>
	<p class="text-muted-foreground mt-4 max-w-2xl text-lg">
		{copy.pitch}
	</p>
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={primaryButton} href={copy.start.href}>{copy.start.text}</a>
		<a class={outlineButton} href={copy.agent.href}>{copy.agent.text}</a>
		<p class="text-muted-foreground text-sm">{copy.needs}</p>
	</div>
	<div class="mt-9">{#if copy.picture}<HeroPicture picture={copy.picture} />{:else}<PitchVideo />{/if}</div>
</section>

<section id="value" class="py-8" aria-labelledby="value-title">
	<h2 id="value-title" class={h2}>{copy.value.title}</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span class="bg-primary text-primary-foreground self-end rounded-lg px-3 py-1.5">{copy.value.ship.ask}</span>
				<span class="bg-muted self-start rounded-lg px-3 py-1.5">{copy.value.ship.done}</span>
			</div>
			<h3 class="text-lg font-semibold">{copy.value.ship.title}</h3>
			<p class="text-muted-foreground mt-1">
				{copy.value.ship.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				<span>{copy.value.secret.label}</span>
				<span class="bg-background border-input rounded-lg border px-3 py-1.5 tracking-widest">••••••••••••</span>
			</div>
			<h3 class="text-lg font-semibold">{copy.value.secret.title}</h3>
			<p class="text-muted-foreground mt-1">
				{copy.value.secret.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(false, copy.value.rollback.bad, '2:14')}
				{@render status(true, copy.value.rollback.good, '2:15')}
			</div>
			<h3 class="text-lg font-semibold">{copy.value.rollback.title}</h3>
			<p class="text-muted-foreground mt-1">
				{copy.value.rollback.body}
			</p>
		</div>
		<div class={card}>
			<div class={picture} aria-hidden="true">
				{@render status(true, 'my-website', copy.value.limits.on)}
				{@render status(false, 'unknown-app', copy.value.limits.off)}
			</div>
			<h3 class="text-lg font-semibold">{copy.value.limits.title}</h3>
			<p class="text-muted-foreground mt-1">
				{copy.value.limits.body}
			</p>
		</div>
	</div>
	<p class="text-muted-foreground mt-2 text-sm">{copy.value.note}</p>
</section>

<section id="how-it-works" class="py-8" aria-labelledby="how-it-works-title">
	<h2 id="how-it-works-title" class={h2}>{copy.how.title}</h2>
	<ol class="mt-5 grid gap-4 md:grid-cols-3" role="list">
		{#each copy.how.steps as step, index (step.title)}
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
		aria-label={copy.how.picture.label}
	>
		<div class="grid gap-3">
			{@render box(copy.how.picture.agent)}
			{@render box(copy.how.picture.browser)}
		</div>
		{@render arrow(copy.how.picture.signedIn)}
		<div class="bg-primary text-primary-foreground rounded-lg px-3 py-6">
			<p class="font-semibold">Deploybot</p>
			<p class="text-sm">{copy.how.picture.middle}</p>
		</div>
		{@render arrow(copy.how.picture.runs)}
		{@render box(copy.how.picture.servers)}
	</div>
</section>

<section id="fit" class="py-8" aria-labelledby="fit-title">
	<h2 id="fit-title" class={h2}>{copy.fit.title}</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		{#each copy.fit.cards as audience (audience.title)}
			<div class={card}>
				<h3 class="text-lg font-semibold">{audience.title}</h3>
				<p class="text-muted-foreground mt-1">{audience.body}</p>
			</div>
		{/each}
	</div>
	<p class="text-muted-foreground mt-4 max-w-2xl">
		{copy.fit.note}
	</p>
</section>

{#if copy.region}
	<section id="region" class="py-8" aria-labelledby="region-title">
		<h2 id="region-title" class={h2}>{copy.region.title}</h2>
		<p class="text-muted-foreground mt-3 max-w-2xl">{copy.region.note}</p>
		<div class="mt-5 grid gap-4 sm:grid-cols-2">
			{#each copy.region.cards as item (item.title)}
				<div class={card}>
					<h3 class="text-lg font-semibold">{item.title}</h3>
					<p class="text-muted-foreground mt-1">{item.body}</p>
				</div>
			{/each}
		</div>
		<p class="mt-2"><a class={[linkClass, 'inline-flex min-h-11 items-center']} href={copy.region.link.href}>{copy.region.link.text}</a></p>
	</section>
{/if}

<section id="limits" class="py-8" aria-labelledby="limits-title">
	<h2 id="limits-title" class={h2}>{copy.limits.title}</h2>
	<div class="mt-5 grid gap-4 sm:grid-cols-2">
		{#each limitLists as list (list.title)}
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
	<p class="mt-2"><a class={[linkClass, 'inline-flex min-h-11 items-center']} href="{DOCS_PATH}#safety">{copy.limits.link}</a></p>
</section>

<section id="source" class="py-8" aria-labelledby="source-title">
	<h2 id="source-title" class={h2}>{copy.source.title}</h2>
	<p class="text-muted-foreground mt-3 max-w-2xl">
		{copy.source.body}
		<a class={linkClass} href="{DOCS_PATH}#parts">{copy.source.link}</a>
	</p>
</section>

<section id="start" class="bg-card mt-8 rounded-xl p-6 sm:p-8" aria-labelledby="start-title">
	<h2 id="start-title" class={h2}>{copy.closing.title}</h2>
	<p class="text-muted-foreground mt-2">{copy.closing.body}</p>
	<p class="mt-6"><a class={primaryButton} href={copy.start.href}>{copy.start.text}</a></p>
</section>
