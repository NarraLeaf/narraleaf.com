import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Cable,
  MessagesSquare,
  Paperclip,
  ShieldCheck,
  Files,
  Undo2,
  Package,
  Plug,
  Languages,
  GitCommitHorizontal,
  Scroll,
  Cpu,
  Leaf,
} from 'lucide-react';
import { isLocale, localizedPath } from '@/lib/i18n';
import { reactRoute } from '@/lib/shared';
import { jsonLdScript, landingMetadata } from '@/lib/seo';
import { studioApplicationJsonLd } from '@/lib/structured-data';
import { getStudioRelease } from '@/lib/studio-release';
import { homepage } from './_home/copy';
import { Clip } from './_home/media';
import { LandingLayout } from './_home/landing-layout';
import { Tour } from './_home/tour';
import './_home/home.css';

function ReactMark() {
  return (
    <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <circle r="2" fill="currentColor" stroke="none" />
      {[0, 60, 120].map((angle) => (
        <ellipse key={angle} rx="11" ry="4.3" transform={`rotate(${angle})`} />
      ))}
    </svg>
  );
}

export async function generateMetadata(props: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await props.params;
  return landingMetadata('home', isLocale(lang) ? lang : 'en');
}

const icons = [Cable, MessagesSquare, Paperclip, ShieldCheck, Files, Undo2];
const proIcons = [Package, Plug, Languages, GitCommitHorizontal, Scroll, Cpu];

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = homepage(lang);
  const url = (path: string) => localizedPath(path, lang);
  const react = url(reactRoute);
  const project = url('/project');
  const release = await getStudioRelease();
  const download = url('/download');
  const card = (i: number) => {
    const Icon = proIcons[i];
    const [title, body] = t.cards[i];
    return (
      <article key={title}>
        <h3>
          <Icon />
          {title}
        </h3>
        <p>{body}</p>
        {i === 0 && <Clip name="build" label={title} />}
        {i === 2 && <Clip name="translation" label={title} />}
      </article>
    );
  };
  return (
    <LandingLayout lang={lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(studioApplicationJsonLd(lang, release.version))}
      />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="studio">
          <div className="hero-intro">
            <h1>
              {t.headline}
              <br />
              {t.prefix}
              <span>{t.accent}</span>
            </h1>
            <p>
              {lang === 'zh'
                ? t.lead.split('\n').map((line) => <span key={line}>{line}</span>)
                : t.lead}
            </p>
            <div className="hero-links">
              <Link className="pill" href={download}>
                {t.download}
                <ArrowRight />
              </Link>
              <Link className="pill secondary" href={url('/docs')}>
                {t.guide}
              </Link>
            </div>
          </div>
          <div className="hero-screen">
            <span aria-hidden>STUDIO</span>
            <Clip name="hero" label="NarraLeaf Studio" />
          </div>
        </section>
        <Tour
          lang={lang}
          sections={t.sections}
          features={t.features}
          scenarios={t.scenarios}
          intro={t.intro}
          introText={t.introText}
          beyond={t.beyond}
          beyondText={t.beyondText}
        />
        <section className="agent wrap" id="agent" tabIndex={-1}>
          <h2>{t.agent}</h2>
          <p>{t.agentText}</p>
          <div className="agent-demo">
            <Clip name="agent" label={t.sidekickDemo} />
          </div>
          <div className="tools">
            {t.tools.map(([title, body], i) => {
              const Icon = icons[i];
              return (
                <article key={title}>
                  <h3>
                    <Icon />
                    {title}
                  </h3>
                  <p>{body}</p>
                </article>
              );
            })}
          </div>
          <div className="publish">
            <article>
              <span aria-hidden>
                2<Leaf />
              </span>
              <h3>{t.migration[0]}</h3>
              <p>{t.migration[1]}</p>
              <Link className="text-link" href={url('/docs/studio/agent/make-a-game#renpy')}>
                {t.migration[2]}
                <ArrowRight />
              </Link>
            </article>
            <article>
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
              >
                <path d="M2 23 14 29M17 27 28 13" strokeWidth="5" strokeLinecap="round" />
                <path d="m10 25 10 5 12-11-10-10Z" fill="currentColor" />
                <circle cx="28" cy="12" r="9" strokeWidth="3" fill="#080a0c" />
                <circle cx="28" cy="12" r="5" strokeWidth="2" />
                <circle cx="14" cy="29" r="7" strokeWidth="2.5" />
              </svg>
              <h3>{t.steam[0]}</h3>
              <p>{t.steam[1]}</p>
              <a
                className="text-link"
                href="https://partner.steamgames.com/doc/gettingstarted/contentsurvey"
              >
                {t.steam[2]}
                <ArrowRight />
              </a>
            </article>
          </div>
        </section>
        <section className="wrap pro" id="production">
          <h2>{t.pro}</h2>
          <p>{t.proText}</p>
          <div className="masonry">{[0, 1, 4, 2, 3, 5].map(card)}</div>
        </section>
        <section className="wrap own" id="license">
          <h2>{t.own}</h2>
          <p>{t.ownText}</p>
          <Link className="text-link" href={url('/docs/studio/licensing')}>
            {t.license}
            <ArrowRight />
          </Link>
        </section>
        <section className="wrap end" id="download">
          <div className="final-cta">
            <div>
              <h2>{t.last}</h2>
              <p>{t.lastText}</p>
              <Link className="pill" href={download}>
                {t.finalDownload}
                <ArrowRight />
              </Link>
            </div>
            <Image
              className="studio-shot"
              src={`/home/${lang}/agent.webp`}
              alt={t.sidekickDemo}
              width={1218}
              height={784}
              unoptimized
            />
          </div>
          <div className="more">
            {[t.react, t.project].map(([title, body], i) => (
              <Link key={title} href={i ? project : react}>
                <div>
                  <h3>
                    {i ? <Leaf /> : <ReactMark />}
                    {title}
                  </h3>
                  <p>{body}</p>
                </div>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </LandingLayout>
  );
}
