<script lang="ts">
	import { DocsNav } from '@more-than-code/product-kit-site';
	import Docs, { contents } from '$lib/site/Docs.svelte';
	import { DOCS_PAGES } from '$lib/site/docs-nav';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { DOCS_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Docs · Deploybot"
	description="Get started with Deploybot: add a server, connect your AI agent, how it stays safe, what it can do and how to host it yourself, with links to the full documentation."
	path={DOCS_PATH}
/>

<DocsNav sections={contents} pages={DOCS_PAGES} path={DOCS_PATH}>
	<Docs />
</DocsNav>
