import { notFound } from 'next/navigation';
import { isLocale, localizedPath } from '@/lib/i18n';
import { landingPageSeo } from '@/lib/landing-seo';
import { projectRoute, siteUrl } from '@/lib/shared';
import { absoluteUrl, jsonLdScript, landingMetadata } from '@/lib/seo';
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
  const url = absoluteUrl(localizedPath(projectRoute, lang));
  const copy = landingPageSeo('project', lang);
  const project = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url,
    name: copy.title,
    description: copy.description,
    inLanguage: lang,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: [
      ['studio', 'NarraLeaf Studio'],
      ['team', 'NarraLeaf Team'],
      ['player', 'NarraLeaf Player'],
      ['react', 'NarraLeaf-React'],
    ].map(([id, name]) => ({
      '@id': `${siteUrl}/#${id}`,
      name,
      subjectOf: { '@id': `${url}#${id}`, '@type': 'WebPageElement' },
    })),
  };
  return (
    <main id="main-content" className="project-page" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(project)} />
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
