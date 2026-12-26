<script lang="ts">
	import Security from '$lib/site/Security.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { SECURITY_ALTERNATES, SECURITY_PATH } from '$lib/site/links';
	import { SECURITY_EN } from '$lib/site/security-copy';
</script>

<SiteHead
	title="{SECURITY_EN.title} · Deploybot"
	description="Defense in depth in Deploybot: what each lock stops, how to protect a project with your passkey, and three ways back in when your passkeys are gone."
	path={SECURITY_PATH}
	alternates={SECURITY_ALTERNATES}
/>

<Security copy={SECURITY_EN} />
