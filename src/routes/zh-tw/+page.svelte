<script lang="ts">
	import About from '$lib/site/About.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { ABOUT_TW } from '$lib/site/about-zh';
	import { HOME_ALTERNATES, ZH_TW_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot：讓 AI 管理你的伺服器，不必交出金鑰"
	description="讓 AI agent 把應用程式部署到你自己的伺服器，它始終拿不到伺服器的金鑰，每台伺服器都有自己的執行清單。開放原始碼，可使用代管服務或自行架設。"
	path={ZH_TW_PATH}
	alternates={HOME_ALTERNATES}
/>

<About copy={ABOUT_TW} />
