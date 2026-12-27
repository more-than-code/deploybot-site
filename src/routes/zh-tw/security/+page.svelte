<script lang="ts">
	import { DocsNav } from '@more-than-code/product-kit-site';
	import Security from '$lib/site/Security.svelte';
	import { DOCS_TW } from '$lib/site/docs-nav';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { SECURITY_ALTERNATES, ZH_TW_SECURITY_PATH } from '$lib/site/links';
	import { SECURITY_TW, securitySections } from '$lib/site/security-copy';
</script>

<SiteHead
	title="{SECURITY_TW.title} · Deploybot"
	description="Deploybot 的縱深防禦：每道鎖能擋下什麼，怎樣用通行金鑰保護專案，以及通行金鑰都沒了時恢復存取的三種方法。"
	path={ZH_TW_SECURITY_PATH}
	alternates={SECURITY_ALTERNATES}
/>

<DocsNav sections={securitySections(SECURITY_TW)} {...DOCS_TW} path={ZH_TW_SECURITY_PATH}>
	<Security copy={SECURITY_TW} />
</DocsNav>
