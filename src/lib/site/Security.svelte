<script lang="ts">
	// Security layers and getting back in (/docs/security and its Chinese pages; DD n5ok). The words are in
	// security-copy.ts, one object per language. Made like Docs (docs/site.md, "Docs"): a chain, a card or a flow first.
	import type { Component } from 'svelte';
	import BellIcon from '@lucide/svelte/icons/bell';
	import ClockIcon from '@lucide/svelte/icons/clock';
	import CircleSlashIcon from '@lucide/svelte/icons/circle-slash';
	import DoorOpenIcon from '@lucide/svelte/icons/door-open';
	import LayersIcon from '@lucide/svelte/icons/layers';
	import KeyRoundIcon from '@lucide/svelte/icons/key-round';
	import TerminalIcon from '@lucide/svelte/icons/terminal';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import SplitIcon from '@lucide/svelte/icons/split';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import { UNPROTECT, type SecurityCopy } from './security-copy';

	let { copy }: { copy: SecurityCopy } = $props();

	type Icon = Component<{ class?: string }>;
	const section = '@container border-t py-9';
	const text = 'mt-3 max-w-2xl';
	const bullets = 'mt-3 max-w-2xl list-disc space-y-2 pl-5';
</script>

{#snippet heading(id: string, title: string, Icon: Icon)}
	<h2 id="{id}-title" class="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
		<Icon class="text-primary size-6 shrink-0" />{title}
	</h2>
{/snippet}

<!-- A number on the line that joins the steps, down the left side. -->
{#snippet node(n: number, last: boolean)}
	{#if !last}<span class="bg-border absolute top-8 bottom-0 left-4 w-px -translate-x-1/2" aria-hidden="true"></span>{/if}
	<span class="bg-primary text-primary-foreground relative flex size-8 items-center justify-center rounded-full text-sm font-semibold" aria-hidden="true">{n}</span>
{/snippet}

{#snippet flow(steps: string[])}
	<ol class="mt-4 max-w-2xl" role="list">
		{#each steps as step, index (step)}
			<li class="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-5 last:pb-0">
				{@render node(index + 1, index === steps.length - 1)}
				<p class="pt-1">{step}</p>
			</li>
		{/each}
	</ol>
{/snippet}

<!-- What a layer stops, and what gets past it: a mark, a word and the text, never the colour alone. -->
{#snippet side(Icon: Icon, colour: string, label: string, words: string)}
	<div class="flex gap-2.5">
		<Icon class="mt-0.5 size-5 shrink-0 {colour}" />
		<div>
			<p class="text-sm font-medium">{label}</p>
			<p class="text-muted-foreground mt-0.5">{words}</p>
		</div>
	</div>
{/snippet}

<div class="pb-6">
	<h1 class="max-w-3xl text-4xl leading-tight font-semibold tracking-tight">{copy.title}</h1>
	{#each copy.intro as words, index (words)}<p class={[text, index === 0 && 'text-muted-foreground text-lg']}>{words}</p>{/each}
</div>

<section id="layers" class={section} aria-labelledby="layers-title">
	{@render heading('layers', copy.layers.title, LayersIcon)}
	<ol class="mt-5" role="list">
		{#each copy.layers.rows as row, index (row.name)}
			<li class="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-7 last:pb-0">
				{@render node(index + 1, index === copy.layers.rows.length - 1)}
				<div>
					<h3 class="pt-0.5 text-lg font-semibold">{row.name}</h3>
					<div class="mt-2 grid gap-3 @min-[34rem]:grid-cols-2 @min-[34rem]:gap-6">
						{@render side(ShieldCheckIcon, 'text-success', copy.layers.stops, row.stops)}
						{@render side(TriangleAlertIcon, 'text-warning', copy.layers.past, row.past)}
					</div>
				</div>
			</li>
		{/each}
	</ol>
	<p class="mt-6 max-w-2xl">{copy.layers.after}</p>
</section>

<section id="protect" class={section} aria-labelledby="protect-title">
	{@render heading('protect', copy.protect.title, ShieldCheckIcon)}
	<p class={text}>{copy.protect.intro}</p>
	{@render flow(copy.protect.steps)}
	{#each copy.protect.after as words (words)}<p class={text}>{words}</p>{/each}
</section>

<section id="ssh" class={section} aria-labelledby="ssh-title">
	{@render heading('ssh', copy.ssh.title, TerminalIcon)}
	<p class={text}>{copy.ssh.intro}</p>
	<div class="text-warning bg-warning/10 border-warning/40 mt-4 flex max-w-2xl gap-2.5 rounded-md border px-3 py-2.5">
		<TriangleAlertIcon class="mt-0.5 size-5 shrink-0" />
		<div>
			<p class="font-semibold">{copy.ssh.now.title}</p>
			<p class="text-foreground mt-0.5">{copy.ssh.now.words}</p>
		</div>
	</div>
	{@render flow(copy.ssh.steps)}
	<h3 class="mt-7 text-lg font-semibold">{copy.ssh.keysTitle}</h3>
	<div class="mt-3 grid gap-4 sm:grid-cols-2">
		{#each copy.ssh.keys as key (key.name)}
			<div class="bg-card min-w-0 rounded-lg border p-4">
				<h4 class="flex items-center gap-2 font-semibold"><KeyRoundIcon class="text-primary size-5 shrink-0" />{key.name}</h4>
				<dl class="mt-3 space-y-2">
					{#each [[copy.ssh.labels.kept, key.kept], [copy.ssh.labels.signs, key.signs], [copy.ssh.labels.checked, key.checked]] as [term, words] (term)}
						<div>
							<dt class="text-muted-foreground text-sm">{term}</dt>
							<dd>{words}</dd>
						</div>
					{/each}
				</dl>
			</div>
		{/each}
	</div>
	{#each copy.ssh.after as words (words)}<p class={text}>{words}</p>{/each}
	<h3 class="mt-7 text-lg font-semibold">{copy.ssh.terminal.title}</h3>
	<p class={text}>{copy.ssh.terminal.intro}</p>
	<ul class={bullets}>
		{#each copy.ssh.terminal.items as item (item)}<li>{item}</li>{/each}
	</ul>
	<h3 class="mt-7 text-lg font-semibold">{copy.ssh.stopTitle}</h3>
	<ul class={bullets}>
		{#each copy.ssh.stop as item (item)}<li>{item}</li>{/each}
	</ul>
</section>

<section id="back-in" class={section} aria-labelledby="back-in-title">
	{@render heading('back-in', copy.back.title, DoorOpenIcon)}
	<p class={text}>{copy.back.intro}</p>
	<div class="mt-5 grid gap-4 @min-[44rem]:grid-cols-3">
		{#each copy.back.ways as way (way.title)}
			<div class="bg-card min-w-0 rounded-lg border p-4">
				<p class="flex items-center gap-2 text-xl font-semibold"><ClockIcon class="text-primary size-5 shrink-0" />{way.time}</p>
				<h3 class="mt-2 font-semibold">{way.title}</h3>
				<p class="text-muted-foreground mt-1">{way.needs}</p>
				<ol class="mt-3 list-decimal space-y-1.5 border-t pt-3 pl-5">
					{#each way.steps as step (step)}<li>{step}</li>{/each}
				</ol>
			</div>
		{/each}
	</div>
	<p class="mt-5 max-w-2xl">{copy.back.command.before}</p>
	<pre class="bg-muted mt-3 rounded-lg px-3 py-2.5 font-mono text-sm wrap-anywhere whitespace-pre-wrap select-all"><code>{UNPROTECT}</code></pre>
	{#each copy.back.command.after as words (words)}<p class={text}>{words}</p>{/each}
	<p class={text}>{copy.back.hosted}</p>
</section>

<section id="warning" class={section} aria-labelledby="warning-title">
	{@render heading('warning', copy.warning.title, BellIcon)}
	<p class="mt-3 max-w-2xl text-lg font-semibold">{copy.warning.lead}</p>
	{@render flow(copy.warning.steps)}
	{#each copy.warning.after as words (words)}<p class="mt-4 max-w-2xl">{words}</p>{/each}
</section>

<section id="ways-around" class={section} aria-labelledby="ways-around-title">
	{@render heading('ways-around', copy.around.title, SplitIcon)}
	<p class={text}>{copy.around.intro}</p>
	<ul class={bullets}>
		{#each copy.around.items as item (item)}<li>{item}</li>{/each}
	</ul>
</section>

<section id="limits" class={section} aria-labelledby="limits-title">
	{@render heading('limits', copy.limits.title, CircleSlashIcon)}
	<ul class={bullets}>
		{#each copy.limits.items as item (item)}<li>{item}</li>{/each}
	</ul>
</section>
