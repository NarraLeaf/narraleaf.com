import {
  DocumentationEntryPage,
  documentationEntryMetadata,
  documentationGenerateStaticParams,
} from '../../documentation-entry';
import { type Locale } from '@/lib/i18n';

export default async function Page(props: PageProps<'/[lang]/docs/player/[[...slug]]'>) {
  const params = await props.params;
  return <DocumentationEntryPage segment="player" locale={params.lang as Locale} slug={params.slug} />;
}

export function generateStaticParams() {
  return documentationGenerateStaticParams('player');
}

export async function generateMetadata(props: PageProps<'/[lang]/docs/player/[[...slug]]'>) {
  const params = await props.params;
  return documentationEntryMetadata({
    segment: 'player',
    locale: params.lang as Locale,
    slug: params.slug,
  });
}
