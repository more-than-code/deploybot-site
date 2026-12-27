// The one script of ours on the site: it marks the section being read in the docs side bar (docs/site.md, "Docs navigation").
import { docsNavScript } from '@more-than-code/product-kit-site/docs-nav';

export const prerender = true;

export const GET = () => docsNavScript();
