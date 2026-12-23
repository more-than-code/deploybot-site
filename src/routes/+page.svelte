<script lang="ts">
	import About from '$lib/site/About.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { HOME_ALTERNATES } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot: Let AI run your servers, without the keys"
	description="Ask your AI agent to deploy to your own servers. It never holds your server keys, and each server keeps its own list of what may run. Open source; hosted or self-hosted."
	path="/"
	alternates={HOME_ALTERNATES}
/>

<About />
