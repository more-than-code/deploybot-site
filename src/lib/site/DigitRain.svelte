<script lang="ts">
	// The falling digits behind the landing page, part of its look (docs/site.md, "Look"). HTML and CSS only: each
	// column is one element that falls for ever at its own speed (app.css, .fx-digits). The digits come from a fixed seed,
	// so every build draws the same rain, and they sit in a data attribute, so they are not page text.
	let seed = 20261225;
	const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
	const COLUMNS = 44;
	const columns = Array.from({ length: COLUMNS }, (_, index) => {
		const digits = Array.from({ length: 10 + Math.floor(random() * 16) }, () => (random() < 0.4 ? ' ' : String(Math.floor(random() * 10)))).join('\n');
		const tone = random();
		return {
			digits,
			tone: tone < 0.14 ? 'ok' : tone < 0.2 ? 'hot' : undefined,
			left: (((index + random() * 0.7) / COLUMNS) * 100).toFixed(2),
			seconds: (16 + random() * 26).toFixed(1),
			start: (random() * 42).toFixed(1),
			// Where the column rests when the visitor asked for less motion.
			rest: Math.floor(random() * 90)
		};
	});
</script>

<div class="fx-digits" aria-hidden="true">
	{#each columns as column (column.left)}
		<span
			class={column.tone}
			data-digits={column.digits}
			style="left: {column.left}%; animation-duration: {column.seconds}s; animation-delay: -{column.start}s; --rest: {column.rest}vh"
		></span>
	{/each}
</div>
