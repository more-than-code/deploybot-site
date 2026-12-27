<script lang="ts">
	import Security from '$lib/site/Security.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { SECURITY_ALTERNATES, ZH_CN_SECURITY_PATH } from '$lib/site/links';
	import { SECURITY_CN } from '$lib/site/security-copy';
</script>

<SiteHead
	title="{SECURITY_CN.title} · Deploybot"
	description="Deploybot 的纵深防御：每把锁能拦住什么，怎样用通行密钥保护项目，以及通行密钥都没了时恢复访问的三种办法。"
	path={ZH_CN_SECURITY_PATH}
	alternates={SECURITY_ALTERNATES}
/>

<Security copy={SECURITY_CN} />
