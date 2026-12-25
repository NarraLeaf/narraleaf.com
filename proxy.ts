export { default as proxy } from './src/proxy';

// Skip asset requests before locale negotiation. Docs still need the proxy
// for both .mdx URLs and Markdown content negotiation.
export const config = {
  matcher: '/((?!_next/static/|_next/image$|static/|home/.*\\.|narraleaf\\.ico$).*)',
};

