<script lang="ts">
	import AboutZh from '$lib/site/AboutZh.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { ABOUT_TW } from '$lib/site/about-zh';
	import { HOME_ALTERNATES, LLMS_PROMPT_TW, ZH_TW_INSTALL_PATH, ZH_TW_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot：讓 AI 管理你的伺服器，不必交出金鑰"
	description="任何支援 MCP 的 AI agent 都能幫你管理自己的伺服器，不需要 SSH 金鑰或雲端平台的 token。只能部署你核准的內容，每次變更都要你確認。開放原始碼，可使用代管服務或自行架設。"
	path={ZH_TW_PATH}
	alternates={HOME_ALTERNATES}
/>

<AboutZh copy={ABOUT_TW} prompt={LLMS_PROMPT_TW} guidePath={ZH_TW_INSTALL_PATH} />
