<script lang="ts">
	import About from '$lib/site/About.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { ABOUT_CN } from '$lib/site/about-zh';
	import { HOME_ALTERNATES, ZH_CN_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot：让 AI 管理你的服务器，不用交出密钥"
	description="让 AI agent 把应用部署到你自己的服务器，它始终拿不到服务器的密钥，每台服务器都有自己的运行清单。开源，可使用托管服务或自己部署。"
	path={ZH_CN_PATH}
	alternates={HOME_ALTERNATES}
/>

<About copy={ABOUT_CN} />
