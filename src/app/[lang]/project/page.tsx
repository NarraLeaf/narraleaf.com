import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { jsonLdScript, landingMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { getProductVersions } from '@/lib/product-versions';
import { Overview, Workflows } from './overview';
import Studio from './studio';
import Team from './team';
import Player from './player';
import ReactBand from './react-band';
import History from './history';

type Props = PageProps<'/[lang]/project'>;

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return landingMetadata('project', lang);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const versions = await getProductVersions();
  return (
    <main id="main-content" className="project-page" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd(lang, [
            { name: 'NarraLeaf', path: '/' },
            { name: 'NarraLeaf Project', path: '/project' },
          ]),
        )}
      />
      <Overview lang={lang} versions={versions} />
      <Studio lang={lang} version={versions.studio} />
      <Team lang={lang} version={versions.team} />
      <Player lang={lang} version={versions.player} />
      <ReactBand lang={lang} version={versions.react} />
      <Workflows lang={lang} />
      <History lang={lang} />
    </main>
  );
}
