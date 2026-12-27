<script lang="ts">
	import { DocsNav } from '@more-than-code/product-kit-site';
	import InstallZhCn, { sections } from '$lib/site/InstallZhCn.svelte';
	import { DOCS_CN } from '$lib/site/docs-nav';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { INSTALL_ALTERNATES, ZH_CN_INSTALL_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="安装指南：在中国大陆的服务器上使用 Deploybot"
	description="把中国大陆的 Linux 服务器接入 Deploybot：离线下载安装包，使用阿里云、腾讯云或华为云的镜像仓库，批准 host，完成第一次部署。"
	path={ZH_CN_INSTALL_PATH}
	alternates={INSTALL_ALTERNATES}
/>

<DocsNav {sections} {...DOCS_CN} path={ZH_CN_INSTALL_PATH}>
	<InstallZhCn />
</DocsNav>
