import { landingPageSeo, landingPaths } from '@/lib/landing-seo';
import { i18n, localizedPath } from '@/lib/i18n';
import { siteUrl } from '@/lib/shared';
import { getPageMarkdownUrl, indexedDocs } from '@/lib/source';

export const revalidate = false;

const guides = [
  'narraleaf-react/installation',
  'narraleaf-react/quick-start',
  'studio/getting-started/create-first-page',
  'studio/blueprint/affection-endings',
  'studio/getting-started/run-and-package',
  'studio/plugin/create-first-plugin',
  'studio/agent/connect',
  'studio/agent/troubleshooting',
  'studio/agent/make-a-game',
  'team/deploy',
  'player/host-api',
];

function entry(page: ReturnType<typeof indexedDocs>[number], withDescription = false) {
  const title = page.data.title.replace(/([\[\]])/g, '\\$1');
  const description = withDescription && page.data.description ? `: ${page.data.description}` : '';
  return `- [${title}](${siteUrl}${getPageMarkdownUrl(page).url})${description}`;
}

export function GET() {
  const lines = ['# NarraLeaf', '', `[llms-full.txt](${siteUrl}/llms-full.txt)`];
  const directory: string[] = [];
  for (const locale of i18n.languages) {
    const pages = indexedDocs(locale);
    const language = locale.toUpperCase();
    lines.push('', `## ${language}`, '');
    for (const key of ['home', 'download', 'react', 'project', 'tutorials'] as const) {
      const { title, description } = landingPageSeo(key, locale);
      lines.push(`- [${title}](${siteUrl}${localizedPath(landingPaths[key], locale)}): ${description}`);
    }
    for (const slug of guides) {
      const page = pages.find((item) => item.slugs.join('/') === slug);
      if (!page) continue;
      lines.push(entry(page, true));
      if (slug === 'studio/agent/make-a-game') {
        lines.push(`- [Ren2Leaf](${siteUrl}${page.url}#renpy)`);
      }
    }

    directory.push('', `## ${language} — /docs`, '');
    for (const page of pages) directory.push(entry(page));
  }

  return new Response([...lines, ...directory].join('\n'));
}
