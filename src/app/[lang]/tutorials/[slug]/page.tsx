import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { VideoFrame } from '@/components/video-frame';
import { i18n, isLocale, localizedPath } from '@/lib/i18n';
import { landingPageSeo } from '@/lib/landing-seo';
import { absoluteUrl, alternatesFor, jsonLdScript, keywordsFor, socialMetadataFor } from '@/lib/seo';
import { siteUrl, tutorialsRoute } from '@/lib/shared';
import {
  formatClock,
  getTutorial,
  isoDuration,
  tutorialBilibiliUrl,
  tutorialEmbedUrl,
  tutorialLocales,
  tutorialSeries,
  tutorialUrl,
  tutorialsCopy,
  youtubeWatchUrl,
} from '@/lib/tutorials';
import { LandingLayout } from '../../_home/landing-layout';
import '../../_home/home.css';
import '../tutorials.css';

export default async function TutorialPage(props: PageProps<'/[lang]/tutorials/[slug]'>) {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) notFound();

  const tutorial = getTutorial(slug, lang);
  if (!tutorial) notFound();

  const copy = tutorialsCopy[lang];
  const { series, video, previous, next } = tutorial;
  const embed = tutorialEmbedUrl(tutorial, lang);
  const bilibili = tutorialBilibiliUrl(tutorial, lang);

  // A video carries its own structured data, so a search result can show the
  // poster, the length and the upload date beside the page.
  const videoJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    publisher: { '@id': `${siteUrl}/#organization` },
    about: { '@id': `${siteUrl}/#studio`, name: 'NarraLeaf Studio' },
    name: video.title,
    description: video.summary,
    thumbnailUrl: absoluteUrl(video.poster),
    uploadDate: video.published,
    duration: isoDuration(video.length),
    embedUrl: embed,
    url: absoluteUrl(tutorialUrl(slug, lang)),
    inLanguage: lang,
  };

  return (
    <LandingLayout lang={lang} active="tutorials">
      <main className="tutorials-page tutorials-episode" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(videoJsonLd)} />

        <Link href={localizedPath(tutorialsRoute, lang)} className="text-link">
          <ArrowLeft aria-hidden />
          {copy.allTutorials}
        </Link>

        <article className="tutorial-article">
          <header className="tutorial-head">
            <p className="tutorial-meta">
              <span>{series.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{video.label}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={isoDuration(video.length)} className="tabular-nums">
                {formatClock(video.length)}
              </time>
            </p>
            <h1>{video.title}</h1>
            <p className="tutorial-description">{video.summary}</p>
          </header>

          <VideoFrame src={embed} title={video.title} className="tutorial-player" />

          <div className="tutorial-links">
            {bilibili ? (
              <a href={bilibili} target="_blank" rel="noreferrer" className="text-link">
                <ExternalLink aria-hidden />
                {copy.watchOnBilibili}
              </a>
            ) : null}
            <a href={youtubeWatchUrl(video.youtube)} target="_blank" rel="noreferrer" className="text-link">
              <ExternalLink aria-hidden />
              {copy.watchOnYouTube}
            </a>
          </div>

          {video.chapters.length > 0 ? (
            <section aria-labelledby="chapters" className="tutorial-chapters">
              <h2 id="chapters">{copy.chapters}</h2>
              <ol className="tutorial-chapter-list">
                {video.chapters.map((chapter) => (
                  <li key={chapter.t} className="tutorial-chapter">
                    <span className="tutorial-chapter-time">{formatClock(chapter.t)}</span>
                    <span className="tutorial-chapter-text">{chapter.text}</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {previous || next ? (
            <nav className="tutorial-pager">
              {previous ? (
                <Link href={tutorialUrl(previous.episode.slug, lang)} className="tutorial-pager-link">
                  <span className="tutorial-pager-label">
                    <ArrowLeft aria-hidden />
                    {copy.previous}
                  </span>
                  <span className="tutorial-pager-title">{previous.video.title}</span>
                </Link>
              ) : (
                <span className="tutorial-pager-gap" />
              )}
              {next ? (
                <Link
                  href={tutorialUrl(next.episode.slug, lang)}
                  className="tutorial-pager-link tutorial-pager-next"
                >
                  <span className="tutorial-pager-label">
                    {copy.next}
                    <ArrowRight aria-hidden />
                  </span>
                  <span className="tutorial-pager-title">{next.video.title}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </article>
      </main>
    </LandingLayout>
  );
}

export function generateStaticParams() {
  return i18n.languages.flatMap((lang) =>
    tutorialSeries(lang).flatMap(({ episodes }) => episodes.map(({ episode }) => ({ lang, slug: episode.slug }))),
  );
}

export async function generateMetadata(props: PageProps<'/[lang]/tutorials/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) notFound();

  const tutorial = getTutorial(slug, lang);
  if (!tutorial) notFound();

  const { video } = tutorial;
  const section = landingPageSeo('tutorials', lang);
  const title = `${video.title} | ${section.title}`;
  const path = `${tutorialsRoute}/${slug}`;
  const social = socialMetadataFor({ locale: lang, path, title, description: video.summary, image: video.poster });
  // The poster is the video's own 16:9 thumbnail, not a 1200x630 card.
  const images = [{ url: video.poster, width: 1280, height: 720, alt: video.title }];

  return {
    title: { absolute: title },
    description: video.summary,
    keywords: keywordsFor(lang, [video.title, ...section.keywords]),
    alternates: alternatesFor(path, lang, tutorialLocales(slug)),
    ...social,
    openGraph: { ...social.openGraph, images },
    twitter: { ...social.twitter, images: [video.poster] },
  };
}
