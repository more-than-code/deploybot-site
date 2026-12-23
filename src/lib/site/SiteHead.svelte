<script lang="ts">
	// Head tags for a public site page: title, description, canonical, Open Graph and Twitter card.
	// The canonical is on the apex for every host, so the console's copies point to deploybot.dev.
	import { SITE_URL } from '$lib/site/links';

	let {
		title,
		description,
		path,
		alternates = []
	}: {
		title: string;
		description: string;
		path: string;
		/** The same page in each language, this one included (hreflang). */
		alternates?: { lang: string; path: string }[];
	} = $props();

	const image = `${SITE_URL}/brand/og-image.png`;
	const imageAlt = 'Deploybot: Let AI run your servers, without the keys';
	const url = $derived(`${SITE_URL}${path}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#each alternates as alternate (alternate.lang)}
		<link rel="alternate" hreflang={alternate.lang} href="{SITE_URL}{alternate.path}" />
	{/each}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Deploybot" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
</svelte:head>
