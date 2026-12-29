// Product Kit's script that lets the assistant grow to a side pane and follow links (docs/site.md, "The assistant").
import { siteChatScript } from '@more-than-code/product-kit-site/chat';

export const prerender = true;

export const GET = () => siteChatScript();
