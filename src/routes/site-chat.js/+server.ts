// Closes the landing pages' chat on Escape while the visitor types in its frame (docs/site.md, "Support chat").
import { siteChatScript } from '@more-than-code/product-kit-site/chat';

export const prerender = true;

export const GET = () => siteChatScript();
