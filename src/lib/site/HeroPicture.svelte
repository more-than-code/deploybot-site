<script lang="ts">
	// The Chinese pages' picture under the headline: the story of the English film in one still, the same release without
	// and with Deploybot. Drawn with page elements, so the text is real, wraps on a phone and follows dark mode.
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CheckIcon from '@lucide/svelte/icons/check';
	import type { Picture } from './about-en';

	let { picture }: { picture: Picture } = $props();
</script>

{#snippet release(title: string, last: string, done: boolean, line: string)}
	<div class={['bg-background flex flex-col rounded-lg border p-4 sm:p-5', done && 'border-status-up']}>
		<p class="text-lg font-semibold">{title}</p>
		<ul class="mt-3 grid gap-2" role="list">
			{#each [...picture.ready, picture.deploy] as step, index (step)}
				{@const open = index === picture.ready.length && !done}
				<li class={['flex items-center gap-3 rounded-lg border px-3 py-2.5', open ? 'border-primary' : 'bg-muted border-transparent']}>
					<span class={['grid size-6 shrink-0 place-items-center rounded-full', open ? 'border-2' : 'bg-status-up text-background']}>
						{#if !open}<CheckIcon class="size-4" aria-hidden="true" />{/if}
					</span>
					<span class="font-medium">{step}</span>
					<span class={['ml-auto text-right text-sm', open ? 'text-primary font-semibold' : 'text-muted-foreground']}
						>{index === picture.ready.length ? last : picture.ai}</span
					>
				</li>
			{/each}
		</ul>
		<p class="text-muted-foreground mt-3">{line}</p>
	</div>
{/snippet}

<figure data-hero-picture class="bg-card rounded-xl border p-4 sm:p-6">
	<div class="grid items-center gap-3 md:grid-cols-[1fr_2.5rem_1fr]">
		{@render release(picture.before.title, picture.before.who, false, picture.before.line)}
		<ArrowRightIcon class="text-primary mx-auto size-7 max-md:rotate-90" aria-hidden="true" />
		{@render release(picture.after.title, picture.ai, true, picture.after.line)}
	</div>
	<figcaption class="text-muted-foreground mt-3 text-sm">{picture.note}</figcaption>
</figure>
