<script lang="ts">
	import AboutZh from '$lib/site/AboutZh.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { HOME_ALTERNATES, ZH_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="Deploybot：让 AI 管理你的服务器，不用交出密钥"
	description="任何支持 MCP 的 AI agent 都能帮你管理自己的服务器，不需要 SSH 密钥或云平台 token。只能部署你批准的内容，每次变更都要你确认。开源，可使用托管服务或自己部署。"
	path={ZH_PATH}
	alternates={HOME_ALTERNATES}
/>

<AboutZh />
