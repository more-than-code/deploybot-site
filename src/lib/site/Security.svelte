<script lang="ts">
	// Security layers and getting back in (/docs/security and its Chinese pages; DD n5ok). The words are in
	// security-copy.ts, one object per language.
	import { GUIDE_PROSE } from './install-zh';
	import { UNPROTECT, type SecurityCopy } from './security-copy';

	let { copy }: { copy: SecurityCopy } = $props();
</script>

{#snippet list(items: string[], ordered = false)}
	<svelte:element this={ordered ? 'ol' : 'ul'}>
		{#each items as item (item)}<li>{item}</li>{/each}
	</svelte:element>
{/snippet}

<!-- A layer's cell: on a phone the table is one block per layer, and each cell carries its column's name. -->
{#snippet cell(label: string, words: string)}
	<td class="py-2 pr-4 align-top last:pr-0 max-sm:block max-sm:pt-0">
		<span class="block font-medium sm:hidden">{label}</span>
		{words}
	</td>
{/snippet}

<article class={GUIDE_PROSE}>
	<h1 class="text-3xl leading-snug font-semibold tracking-tight">{copy.title}</h1>
	{#each copy.intro as words (words)}<p>{words}</p>{/each}

	<h2 id="layers">{copy.layers.title}</h2>
	<table class="mt-3 w-full max-sm:block">
		<thead class="border-b text-left max-sm:hidden">
			<tr>
				<th class="w-1/5 py-2 pr-4 font-semibold" scope="col">{copy.layers.name}</th>
				<th class="w-2/5 py-2 pr-4 font-semibold" scope="col">{copy.layers.stops}</th>
				<th class="py-2 font-semibold" scope="col">{copy.layers.past}</th>
			</tr>
		</thead>
		<tbody class="divide-y max-sm:block">
			{#each copy.layers.rows as row (row.name)}
				<tr class="max-sm:block max-sm:py-2">
					<th class="py-2 pr-4 text-left align-top font-semibold max-sm:block" scope="row">{row.name}</th>
					{@render cell(copy.layers.stops, row.stops)}
					{@render cell(copy.layers.past, row.past)}
				</tr>
			{/each}
		</tbody>
	</table>
	<p>{copy.layers.after}</p>

	<h2 id="protect">{copy.protect.title}</h2>
	<p>{copy.protect.intro}</p>
	{@render list(copy.protect.steps, true)}
	{#each copy.protect.after as words (words)}<p>{words}</p>{/each}

	<h2 id="back-in">{copy.back.title}</h2>
	<p>{copy.back.intro}</p>
	{#each copy.back.ways as way (way.title)}
		<h3>{way.title}</h3>
		<p>{way.needs}</p>
		{@render list(way.steps, true)}
	{/each}
	<p>{copy.back.command.before}</p>
	<pre class="select-all"><code>{UNPROTECT}</code></pre>
	{#each copy.back.command.after as words (words)}<p>{words}</p>{/each}
	<p>{copy.back.hosted}</p>

	<h2 id="warning">{copy.warning.title}</h2>
	{#each copy.warning.body as words (words)}<p>{words}</p>{/each}
	{@render list(copy.warning.steps, true)}
	<p>{copy.warning.after}</p>

	<h2 id="ways-around">{copy.around.title}</h2>
	<p>{copy.around.intro}</p>
	{@render list(copy.around.items)}

	<h2 id="limits">{copy.limits.title}</h2>
	{@render list(copy.limits.items)}
</article>
