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
  Plus,
  Languages,
  GitCommitHorizontal,
  Scroll,
  Cpu,
  FolderOpen,
  LayoutTemplate,
  PackageCheck,
  RefreshCw,
  Replace,
  Workflow,
} from 'lucide-react';
import { isLocale, localizedPath } from '@/lib/i18n';
import { reactRoute, siteLogoPath } from '@/lib/shared';
import { jsonLdScript, landingMetadata } from '@/lib/seo';
import { studioApplicationJsonLd } from '@/lib/structured-data';
import { getStableStudioRelease } from '@/lib/studio-release';
import { homepage } from './_home/copy';
import { Clip } from './_home/media';
import { LandingLayout, qqGroupUrl } from './_home/landing-layout';
import { Tour } from './_home/tour';
import './_home/home.css';

function SteamLogo() {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="currentColor">
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z" />
    </svg>
  );
}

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
const proIcons = [
  Package,
  Plug,
  Plus,
  Languages,
  GitCommitHorizontal,
  Scroll,
  Cpu,
  LayoutTemplate,
  FolderOpen,
  RefreshCw,
  PackageCheck,
  Replace,
  Workflow,
];

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = homepage(lang);
  const url = (path: string) => localizedPath(path, lang);
  const react = url(reactRoute);
  const project = url('/project');
  const release = await getStableStudioRelease();
  const download = url('/download');
  const shotLang = lang === 'ja' ? 'en' : lang;
  const shots: Record<number, { name: string; width: number; height: number }> = {
    1: { name: 'plugin-store', width: 1600, height: 1000 },
    3: { name: 'scene-history', width: 677, height: lang === 'en' ? 672 : 604 },
    5: { name: 'workspace-overview', width: 1800, height: 1012 },
    6: { name: 'project-wizard', width: 1520, height: 1240 },
    7: { name: 'assets', width: 1800, height: 1012 },
    8: { name: 'dev-reload', width: 1200, height: 675 },
    9: { name: 'patch-export', width: 1040, height: 1273 },
  };
  const card = (i: number) => {
    const Icon = proIcons[i];
    const [title, body] = t.cards[i];
    const shot = shots[i];
    return (
      <article key={title}>
        <h3>
          <Icon />
          {title}
        </h3>
        <p>{body}</p>
        {i === 0 && <Clip name="build" label={title} />}
        {i === 2 && <Clip name="translation" label={title} />}
        {shot && (
          <Image
            className="shot"
            src={`/static/img/docs/studio/${shotLang}/${shot.name}.webp`}
            alt={title}
            width={shot.width}
            height={shot.height}
            unoptimized={shot.name === 'dev-reload'}
            sizes="(max-width: 760px) calc(90vw - 40px), (max-width: 1310px) calc(44vw - 70px), 506px"
            quality={60}
          />
        )}
      </article>
    );
  };
  return (
    <LandingLayout lang={lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(studioApplicationJsonLd(lang, release.tag_name))}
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
              <Image
                className="ren2leaf-icon"
                src="/home/ren2leaf-icon.svg"
                alt=""
                width={40}
                height={40}
                unoptimized
              />
              <h3>{t.migration[0]}</h3>
              <p>{t.migration[1]}</p>
              <Link className="text-link" href={url('/docs/studio/agent/make-a-game#renpy')}>
                {t.migration[2]}
                <ArrowRight />
              </Link>
            </article>
            <article>
              <SteamLogo />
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
            <article>
              <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true" fill="currentColor">
                <path d="M16 0.5L29.4234 8.25V23.75L16 31.5L2.57661 23.75V8.25L16 0.5Z" />
              </svg>
              <h3>{t.skills[0]}</h3>
              <p>{t.skills[1]}</p>
              <a className="text-link" href="https://github.com/NarraLeaf/Skills">
                {t.skills[2]}
                <ArrowRight />
              </a>
            </article>
          </div>
        </section>
        <section className="wrap pro" id="production">
          <h2>{t.pro}</h2>
          <p>{t.proText}</p>
          <div className="masonry">
            <div className="masonry-col">{[0, 1, 4, 2, 3, 10, 11].map(card)}</div>
            <div className="masonry-col">{[5, 6, 7, 8, 9].map(card)}</div>
          </div>
        </section>
        <section className="wrap own" id="license">
          <h2>{t.own}</h2>
          <p>{t.ownText}</p>
          <Link className="text-link" href={url('/docs/studio/licensing')}>
            {t.license}
            <ArrowRight />
          </Link>
        </section>
        <section className="wrap studio-faq" id="faq" aria-labelledby="faq-title">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={jsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: lang,
              mainEntity: t.faq.map(([question, answer]) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            })}
          />
          <h2 id="faq-title">{t.faqTitle}</h2>
          <p>{t.faqText}</p>
          {t.faq.map(([question, answer], index) => (
            <details key={question} open={index === 0 ? true : undefined}>
              <summary>
                {question}
                <Plus aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section className="wrap end" id="download">
          <div className="final-cta">
            <div>
              <h2>{t.last}</h2>
              <p>{t.lastText}</p>
              <div className="final-actions">
                <Link className="pill" href={download}>
                  {lang === 'zh' ? t.download : t.finalDownload}
                  <ArrowRight />
                </Link>
                {lang === 'zh' && (
                  <a className="pill secondary" href={qqGroupUrl} target="_blank" rel="noopener noreferrer">
                    加入QQ交流群
                  </a>
                )}
              </div>
            </div>
            <span className="studio-shot">
              {[
                ['agent', t.sidekickDemo],
                ['story', t.features[0][0]],
                ['canvas', t.features[1][0]],
                ['timeline', t.features[4][0]],
              ].map(([name, alt], index) => (
                <Image
                  key={name}
                  src={`/home/${lang}/${name}.webp`}
                  alt={alt}
                  style={{ animationDelay: `${index * 4 - 16}s` }}
                  fill
                  unoptimized
                />
              ))}
            </span>
          </div>
          <div className="more">
            {[t.react, t.project].map(([title, body], i) => (
              <Link key={title} href={i ? project : react}>
                <div>
                  <h3>
                    {i ? (
                      <Image
                        className="brand-leaf"
                        src={siteLogoPath}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                      />
                    ) : (
                      <ReactMark />
                    )}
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
