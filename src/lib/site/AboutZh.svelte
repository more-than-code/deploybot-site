<script lang="ts">
	// The Chinese overview (/zh-cn and /zh-tw, DD a8fm): the About page's main points and what to know before
	// starting. Shorter than About on purpose. The words are in about-zh.ts.
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import HouseIcon from '@lucide/svelte/icons/house';
	import KeyRoundIcon from '@lucide/svelte/icons/key-round';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import CircleXIcon from '@lucide/svelte/icons/circle-x';
	import ContainerIcon from '@lucide/svelte/icons/container';
	import DownloadIcon from '@lucide/svelte/icons/download';
	import ListChecksIcon from '@lucide/svelte/icons/list-checks';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import MessageSquareIcon from '@lucide/svelte/icons/message-square';
	import NetworkIcon from '@lucide/svelte/icons/network';
	import PlugIcon from '@lucide/svelte/icons/plug';
	import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
	import UsersIcon from '@lucide/svelte/icons/users';
	import HeroCycle from './HeroCycle.svelte';
	import { ABOUT_TW, type AboutZhCopy } from './about-zh';
	import { CYCLE_CN, CYCLE_TW } from './hero-cycle';
	import { MCP_URL, REPO_URL, SIGN_IN_URL } from './links';

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const primaryButton = `bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium ${focus}`;
	const outlineButton = `bg-background hover:bg-muted inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium ${focus}`;
	const linkClass = `text-primary underline-offset-4 hover:underline ${focus}`;
	const codeBlock = 'bg-muted mt-2 rounded-lg border px-3 py-2 font-mono text-xs break-words whitespace-pre-wrap select-all';

	let { copy, prompt, guidePath }: { copy: AboutZhCopy; prompt: string; guidePath: string } = $props();

	const reasonIcons = [KeyRoundIcon, ListChecksIcon, RotateCcwIcon];
	const regionIcons = [NetworkIcon, ContainerIcon, DownloadIcon, LogInIcon];
	const useIcons = [HouseIcon, UsersIcon, MessageSquareIcon];
	const cycle = $derived(copy === ABOUT_TW ? CYCLE_TW : CYCLE_CN);
</script>

<section class="grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_1fr]" aria-labelledby="hero-title">
	<div>
		<h1 id="hero-title" class="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-tight">
			{#each copy.title as part (part)}<span class="whitespace-nowrap">{part}</span><wbr />{/each}
		</h1>
		<p class="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
			{copy.pitch}
		</p>
		<div class="mt-8 flex flex-wrap items-center gap-3">
			<a class={primaryButton} href={SIGN_IN_URL}>{copy.start}</a>
			<a class={outlineButton} href={guidePath}>{copy.guide}</a>
		</div>
		<p class="text-muted-foreground mt-3 text-sm">
			{copy.facts}
		</p>
	</div>
	<HeroCycle copy={cycle} />
</section>

<section class="py-8" aria-labelledby="value-title">
	<h2 id="value-title" class="text-2xl font-semibold tracking-tight">{copy.reasonsTitle}</h2>
	<ul class="mt-4 grid gap-4 md:grid-cols-3" role="list">
		{#each copy.reasons as reason, i (reason.title)}
			{@const Icon = reasonIcons[i]}
			<li class="rounded-xl border p-5">
				<div class="flex items-center gap-2">
					<Icon class="text-primary size-5 shrink-0" aria-hidden="true" />
					<h3 class="font-semibold">{reason.title}</h3>
				</div>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{reason.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section class="bg-primary/5 border-primary/40 my-8 scroll-mt-4 rounded-2xl border p-5 sm:p-8" aria-labelledby="region-title">
	<h2 id="region-title" class="text-2xl font-semibold tracking-tight">{copy.region.title}</h2>
	<p class="text-muted-foreground mt-2 leading-relaxed">
		{copy.region.note}
	</p>
	<ul class="mt-4 grid gap-4 md:grid-cols-2" role="list">
		{#each copy.region.cards as item, i (item.title)}
			{@const Icon = regionIcons[i]}
			<li class="bg-background rounded-xl border p-5">
				<div class="flex items-center gap-2">
					<Icon class="text-primary size-5 shrink-0" aria-hidden="true" />
					<h3 class="font-semibold">{item.title}</h3>
				</div>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{item.body}</p>
			</li>
		{/each}
	</ul>
	<p class="mt-5">
		<a class={outlineButton} href={`${guidePath}${copy.region.link.hash}`}>{copy.region.link.text}</a>
	</p>
</section>

<section class="py-8" aria-labelledby="connect-title">
	<h2 id="connect-title" class="text-2xl font-semibold tracking-tight">{copy.connect.title}</h2>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="flex min-w-0 flex-col rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<FileTextIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">{copy.connect.llms.title}</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				{copy.connect.llms.body}
			</p>
			<pre class={codeBlock}><code>{prompt}</code></pre>
		</div>
		<div class="flex min-w-0 flex-col rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<PlugIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">{copy.connect.mcp.title}</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				{copy.connect.mcp.body}
			</p>
			<pre class={codeBlock}><code>{MCP_URL}</code></pre>
		</div>
	</div>
</section>

<section class="py-8" aria-labelledby="uses-title">
	<h2 id="uses-title" class="text-2xl font-semibold tracking-tight">{copy.usesTitle}</h2>
	<ul class="mt-4 grid gap-4 md:grid-cols-3" role="list">
		{#each copy.uses as useCase, i (useCase.title)}
			{@const Icon = useIcons[i]}
			<li class="rounded-xl border p-5">
				<Icon class="text-primary size-5" aria-hidden="true" />
				<h3 class="mt-2 font-semibold">{useCase.title}</h3>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{useCase.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section class="py-8" aria-labelledby="ai-title">
	<h2 id="ai-title" class="text-2xl font-semibold tracking-tight">{copy.can.title}</h2>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<CircleCheckIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">{copy.can.yes.title}</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				{copy.can.yes.body}
			</p>
		</div>
		<div class="rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<CircleXIcon class="text-destructive size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">{copy.can.no.title}</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{copy.can.no.body}</p>
		</div>
	</div>
</section>

<section class="py-8" aria-labelledby="source-title">
	<h2 id="source-title" class="text-2xl font-semibold tracking-tight">{copy.source.title}</h2>
	<p class="text-muted-foreground mt-2 leading-relaxed">
		{copy.source.before}
		<a class={linkClass} href={REPO_URL('bot-agent')} rel="noopener noreferrer" target="_blank"
			>bot-agent<span class="sr-only">{copy.newTab}</span></a
		>
		{copy.source.agent}
		<a class={linkClass} href={REPO_URL('bot-control-plane')} rel="noopener noreferrer" target="_blank"
			>bot-control-plane<span class="sr-only">{copy.newTab}</span></a
		>
		{copy.source.server}{copy.source.after}
	</p>
</section>

<section class="py-8" aria-labelledby="start-title">
	<h2 id="start-title" class="text-2xl font-semibold tracking-tight">{copy.stepsTitle}</h2>
	<ol class="mt-4 grid gap-4 sm:grid-cols-3">
		{#each copy.steps as step, index (step)}
			<li class="rounded-xl border p-5">
				<p class="text-muted-foreground text-sm font-medium">{copy.step[0]} {index + 1} {copy.step[1]}</p>
				<p class="mt-1 font-semibold">{step}</p>
			</li>
		{/each}
	</ol>
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={primaryButton} href={SIGN_IN_URL}>{copy.start}</a>
		<a class={outlineButton} href={guidePath}>{copy.guide}</a>
	</div>
</section>
