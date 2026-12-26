import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { isLocale } from '@/lib/i18n';
import { landingMetadata } from '@/lib/seo';
import {
  bilibiliCollectionUrl,
  formatClock,
  tutorialSeries,
  tutorialUrl,
  tutorialsCopy,
  youtubePlaylistUrl,
} from '@/lib/tutorials';
import { LandingLayout } from '../_home/landing-layout';
import '../_home/home.css';
import './tutorials.css';

export default async function TutorialsIndexPage(props: PageProps<'/[lang]/tutorials'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();

  const copy = tutorialsCopy[lang];
  const groups = tutorialSeries(lang);

  return (
    <LandingLayout lang={lang} active="tutorials">
      <main className="tutorials-page" lang={lang}>
        <header className="tutorials-head">
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </header>

        {groups.length === 0 ? (
          <p className="tutorials-empty">{copy.empty}</p>
        ) : (
          groups.map(({ series, episodes }, seriesIndex) => (
            <section key={series.id} aria-labelledby={`series-${series.id}`} className="tutorials-series">
              <div className="tutorials-series-head">
                <h2 id={`series-${series.id}`}>{series.title[lang]}</h2>
                <div className="tutorials-series-links">
                  {lang === 'zh' && series.bilibili ? (
                    <a href={bilibiliCollectionUrl(series.bilibili)} target="_blank" rel="noreferrer">
                      <ExternalLink aria-hidden />
                      {copy.collection}
                    </a>
                  ) : null}
                  <a href={youtubePlaylistUrl(series.playlist[lang])} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden />
                    {copy.playlist}
                  </a>
                </div>
              </div>

              <ol className="tutorials-grid">
                {episodes.map(({ episode, video }, index) => (
                  <li key={episode.slug}>
                    <article className="tutorial-card">
                      <div className="tutorial-cover">
                        <Image
                          src={video.poster}
                          alt=""
                          fill
                          preload={seriesIndex === 0 && index === 0}
                          sizes="(min-width: 72rem) 22rem, (min-width: 1024px) calc((100vw - 6rem) / 3), (min-width: 640px) calc(50vw - 2.25rem), calc(100vw - 3rem)"
                          className="tutorial-cover-image"
                        />
                        <span className="tutorial-length">{formatClock(video.length)}</span>
                      </div>
                      <div className="tutorial-card-body">
                        <p className="tutorial-label">{video.label}</p>
                        <h3 className="tutorial-title">
                          {/* Stretched over the whole card, so the title stays the one link. */}
                          <Link href={tutorialUrl(episode.slug, lang)} prefetch={false}>
                            {video.title}
                          </Link>
                        </h3>
                        <p className="tutorial-card-summary">
                          {lang === 'zh' ? video.summary.replace(/。$/, '').replaceAll('。', '，') : video.summary}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          ))
        )}
      </main>
    </LandingLayout>
  );
}

export async function generateMetadata(props: PageProps<'/[lang]/tutorials'>): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();

  return landingMetadata('tutorials', lang);
}
