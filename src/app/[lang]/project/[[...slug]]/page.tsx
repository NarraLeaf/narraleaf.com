import { notFound } from 'next/navigation';
import { i18n, isLocale } from '@/lib/i18n';
import { jsonLdScript, landingMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { Overview, Workflows } from '../overview';
import Team from '../team';
import Player from '../player';
import History from '../history';

type Props = PageProps<'/[lang]/project/[[...slug]]'>;

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang, slug: [] }));
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return landingMetadata('project', lang);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || slug?.length) notFound();
  return (
    <main id="main-content" className="hub" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd(lang, [
            { name: 'NarraLeaf', path: '/' },
            { name: 'NarraLeaf Project', path: '/project' },
          ]),
        )}
      />
      <Overview lang={lang} />
      <Team lang={lang} />
      <Player lang={lang} />
      <Workflows lang={lang} />
      <History lang={lang} />
    </main>
  );
}
