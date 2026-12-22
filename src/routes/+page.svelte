<script lang="ts">
	import About from '$lib/site/About.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { HOME_ALTERNATES } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot: Let AI run your servers, without the keys"
	description="Let any AI agent that speaks MCP run your own servers, without SSH keys or cloud tokens. Catalog only, as you, after a confirm step. Open source; hosted or self-hosted."
	path="/"
	alternates={HOME_ALTERNATES}
/>

<About />
