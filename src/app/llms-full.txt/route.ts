import { i18n } from '@/lib/i18n';
import { getLLMText, indexedDocs } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const pages = i18n.languages.flatMap(indexedDocs);
  const scanned: string[] = [];
  // Dynamic previews compile the MDX body on demand. Bound concurrent compiles.
  for (let i = 0; i < pages.length; i += 8) {
    scanned.push(...await Promise.all(pages.slice(i, i + 8).map(getLLMText)));
  }

  return new Response(scanned.join('\n\n'));
}
