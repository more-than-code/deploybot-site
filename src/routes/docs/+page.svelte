<script lang="ts">
	import Docs from '$lib/site/Docs.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { DOCS_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Docs · Deploybot"
	description="Get started with Deploybot: add a server, connect your AI agent, how it stays safe, what it can do and how to host it yourself, with links to the full documentation."
	path={DOCS_PATH}
/>

<Docs />
