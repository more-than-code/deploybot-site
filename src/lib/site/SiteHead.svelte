<script lang="ts">
	// Product Kit's head tags (title, description, canonical, link preview) with what every page of this site shares.
	import type { ComponentProps } from 'svelte';
	import { SiteHead } from '@more-than-code/product-kit-site';
	import { SITE_URL } from '$lib/site/links';

	let props: Omit<ComponentProps<typeof SiteHead>, 'site'> = $props();

	const site = {
		origin: SITE_URL,
		name: 'Deploybot',
		image: '/brand/og-image.png',
		imageAlt: 'Deploybot: Let AI run your servers, without the keys'
	};
</script>

<SiteHead {site} {...props} />
