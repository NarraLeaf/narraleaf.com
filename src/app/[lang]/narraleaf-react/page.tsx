import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { highlight } from 'fumadocs-core/highlight';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Braces,
  CodeXml,
  Component,
  Database,
  FileText,
  Gamepad2,
  GraduationCap,
  Megaphone,
  Plus,
  Sparkles,
  Table2,
} from 'lucide-react';
import { GithubLogo } from '@/components/brand-icons';
import { isLocale, localizedPath, type Locale } from '@/lib/i18n';
import { landingPageSeo } from '@/lib/landing-seo';
import { absoluteUrl, jsonLdScript, landingMetadata } from '@/lib/seo';
import { reactRoute, siteUrl } from '@/lib/shared';
import { LandingLayout, reactRepository } from '../_home/landing-layout';
import en from './en.json';
import ja from './ja.json';
import zh from './zh.json';
import { ReactCodeTabs } from './code-tabs';
import { ReactInstallBox } from './install-box';
import { ReactDemoPlayer } from './player';
import '../_home/home.css';
import './react.css';

type Props = { params: Promise<{ lang: string }> };
type ReactCopy = typeof zh;

const translations: Record<Locale, ReactCopy> = { en, ja, zh };
const scenarioIcons = [Gamepad2, Megaphone, GraduationCap, Bot];
const foundationIcons = [CodeXml, Database, Component, Sparkles];
const resourceIcons = [BookOpen, FileText, Braces, Table2];
const npmRepository = 'https://www.npmjs.com/package/narraleaf-react';
const context7Repository = 'https://context7.com/narraleaf/narraleaf.com';

async function content({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: translations[lang] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await content(props);
  return landingMetadata('react', lang);
}

export default async function ReactPage(props: Props) {
  const { lang, t } = await content(props);
  const done = (path: string) => localizedPath(path, lang);
  const docs = done('/docs/narraleaf-react');
  const studio = done('/');
  const project = done('/project');
  const seo = landingPageSeo('react', lang);
  const pageUrl = absoluteUrl(done(reactRoute));

  const [storyCode, appCode, dialogCode] = await Promise.all([
    highlight(t.codeStory, {
      lang: 'ts',
      theme: 'github-dark',
    }),
    highlight(t.codeApp, {
      lang: 'tsx',
      theme: 'github-dark',
    }),
    highlight(t.codeDialog, {
      lang: 'tsx',
      theme: 'github-dark',
    }),
  ]);

  const tabs = [
    { id: 'story', label: t.codeTabs[0][0], hint: t.codeTabs[0][1], content: storyCode },
    { id: 'app', label: t.codeTabs[1][0], hint: t.codeTabs[1][1], content: appCode },
    { id: 'dialog', label: t.codeTabs[2][0], hint: t.codeTabs[2][1], content: dialogCode },
  ];

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name: 'NarraLeaf-React',
    description: seo.description,
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'Interactive Narrative Player',
    operatingSystem: 'Web',
    softwareVersion: t.version.replace(/^v/, ''),
    url: pageUrl,
    downloadUrl: npmRepository,
    codeRepository: reactRepository,
    programmingLanguage: 'TypeScript',
    inLanguage: ['en', 'zh', 'ja'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': `${siteUrl}/#organization` },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: t.faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  const resourceHrefs = [docs, '/llms.txt', context7Repository, null];

  return (
    <LandingLayout lang={lang} reactPage>
      <main className="react-page" lang={lang}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(appJsonLd)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(faqJsonLd)}
        />

        <section className="hero react-hero" id="overview">
          <div className="hero-intro">
            <div className="react-meta">
              <span className="react-version">
                <BadgeCheck aria-hidden="true" />
                {t.version}
              </span>
              {t.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
            <h1>
              {t.headlineTop}
              <br />
              <span>{t.headlineAccent}</span>
              <br />
              {t.headlineBottom}
            </h1>
            <p className="react-lead">{t.lead}</p>
            <div className="hero-links">
              <Link className="pill" href={docs}>
                {t.start}
                <ArrowRight />
              </Link>
              <a
                className="pill secondary"
                href={reactRepository}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubLogo />
                {t.repo}
              </a>
            </div>
            <ReactInstallBox
              label={t.install}
              copyLabel={t.copy}
              copiedLabel={t.copied}
            />
          </div>

          <div className="react-playground">
            <ReactCodeTabs tabs={tabs} />
            <div className="react-playground-preview">
              <div className="react-preview-bar">
                <span className="react-live-dot" aria-hidden="true" />
                <span>{t.preview}</span>
                <small>{t.previewStatus}</small>
              </div>
              <ReactDemoPlayer
                title={`${t.preview} · NarraLeaf-React`}
                src={`/${lang}/nlr-demo-frame?demo=introduction`}
              />
            </div>
          </div>

          <p className="react-fact-capsule">{seo.description}</p>
        </section>

        <section className="wrap react-section" id="scenarios">
          <header className="react-section-head">
            <p className="react-eyebrow">{t.scenarioEyebrow}</p>
            <h2>{t.scenarioTitle}</h2>
            <p>{t.scenarioIntro}</p>
          </header>
          <div className="react-scenario-grid">
            {t.scenarios.map(([title, body], index) => {
              const Icon = scenarioIcons[index];
              return (
                <article className="react-card react-scenario-card" key={title}>
                  <div className="react-card-top">
                    <span className="react-card-index">0{index + 1}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="wrap react-section" id="foundation">
          <header className="react-section-head">
            <p className="react-eyebrow">{t.foundationEyebrow}</p>
            <h2>{t.foundationTitle}</h2>
            <p>{t.foundationIntro}</p>
          </header>
          <div className="react-foundation-panel">
            {t.foundation.map(([title, body, tag], index) => {
              const Icon = foundationIcons[index];
              return (
                <article className="react-foundation-item" key={title}>
                  <span className="react-card-index">0{index + 1}</span>
                  <h3>
                    <Icon aria-hidden="true" />
                    {title}
                  </h3>
                  <p>{body}</p>
                  <code>{tag}</code>
                </article>
              );
            })}
          </div>
        </section>

        <section className="wrap react-section" id="architecture">
          <header className="react-section-head">
            <p className="react-eyebrow">{t.compareEyebrow}</p>
            <h2>{t.compareTitle}</h2>
            <p>{t.compareIntro}</p>
          </header>
          <div
            className="react-table-wrap"
            tabIndex={0}
            role="region"
            aria-label={t.compareTitle}
          >
            <table className="react-compare">
              <thead>
                <tr>
                  {t.compareHeaders.map((header) => (
                    <th scope="col" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compareRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th scope="row" key={cell}>
                          {cell}
                        </th>
                      ) : (
                        <td key={`${row[0]}-${index}`}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="react-table-note">{t.compareNote}</p>
        </section>

        <section className="wrap react-section react-ai" id="ai">
          <div className="react-ai-copy">
            <p className="react-eyebrow">{t.aiEyebrow}</p>
            <h2>{t.aiTitle}</h2>
            <p>{t.aiBody}</p>
            <div className="react-ai-snippet" aria-hidden="true">
              <span>TypeScript</span>
              <code>{'const scene = new Scene("intro");\nscene.action([emma.say`Hello`]);'}</code>
            </div>
          </div>

          <div className="react-resources">
            <h3>{t.aiResourcesTitle}</h3>
            <div className="react-resource-list">
              {t.aiResources.map(([title, body, cta], index) => {
                const Icon = resourceIcons[index];
                const href = resourceHrefs[index];
                const inner = (
                  <>
                    <div className="react-resource-head">
                      <Icon aria-hidden="true" />
                      <h4>{title}</h4>
                    </div>
                    <p>{body}</p>
                    {href ? (
                      <span className="react-resource-cta">
                        {cta}
                        {href.startsWith('http') ? <ArrowUpRight /> : <ArrowRight />}
                      </span>
                    ) : (
                      <span className="react-resource-soon">{cta}</span>
                    )}
                  </>
                );

                if (!href) {
                  return (
                    <div className="react-resource react-resource-planned" key={title}>
                      {inner}
                    </div>
                  );
                }

                if (href.startsWith('http')) {
                  return (
                    <a
                      className="react-resource"
                      key={title}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <Link className="react-resource" key={title} href={href}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="wrap react-section react-faq" id="faq">
          <header className="react-section-head">
            <p className="react-eyebrow">{t.faqEyebrow}</p>
            <h2>{t.faqTitle}</h2>
          </header>
          <div className="react-faq-list">
            {t.faq.map(([question, answer], index) => (
              <details key={question} open={index === 0 ? true : undefined}>
                <summary>
                  <span className="react-faq-index">0{index + 1}</span>
                  <h3>{question}</h3>
                  <Plus aria-hidden="true" />
                </summary>
                <div className="react-faq-answer">
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap react-section" id="start">
          <div className="react-start">
            <div className="react-start-copy">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaBody}</p>
              <div className="hero-links">
                <Link className="pill" href={docs}>
                  {t.ctaDocs}
                  <ArrowRight />
                </Link>
                <a
                  className="pill secondary"
                  href={reactRepository}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubLogo />
                  {t.ctaRepo}
                </a>
                <a
                  className="pill secondary"
                  href={npmRepository}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.ctaNpm}
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="react-ecosystem">
              <span className="react-ecosystem-badge">
                <BadgeCheck aria-hidden="true" />
                {t.ecosystemBadge}
              </span>
              <h3>{t.ecosystemTitle}</h3>
              <p>{t.ecosystemBody}</p>
              <div className="react-ecosystem-links">
                <Link href={studio}>
                  {t.studioLink}
                  <ArrowRight />
                </Link>
                <Link href={project}>
                  {t.projectLink}
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </LandingLayout>
  );
}
