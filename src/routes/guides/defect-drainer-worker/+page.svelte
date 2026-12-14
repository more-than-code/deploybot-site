<script lang="ts">
	import DdWorkerGuide from '$lib/site/DdWorkerGuide.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { DD_WORKER_GUIDE_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Run a Defect Drainer worker on a Deploybot host · Deploybot"
	description="Install Defect Drainer's open-source worker on your own host once, then edit its policy and API key from the Deploybot console."
	path={DD_WORKER_GUIDE_PATH}
/>

<DdWorkerGuide />
