<script lang="ts">
	import { DocsNav } from '@more-than-code/product-kit-site';
	import DdWorkerGuide, { sections } from '$lib/site/DdWorkerGuide.svelte';
	import { DOCS_PAGES } from '$lib/site/docs-nav';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { DD_WORKER_GUIDE_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Run a Defect Drainer worker on a Deploybot host · Deploybot"
	description="Install Defect Drainer's open-source worker on your own host once, then edit its policy and API key from the Deploybot console."
	path={DD_WORKER_GUIDE_PATH}
/>

<DocsNav {sections} pages={DOCS_PAGES} path={DD_WORKER_GUIDE_PATH}>
	<DdWorkerGuide />
</DocsNav>
