import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { highlight } from 'fumadocs-core/highlight';
import { ArrowRight, Box, CodeXml, Paintbrush, Sparkles, Zap } from 'lucide-react';
import { GithubLogo } from '@/components/brand-icons';
import { isLocale, localizedPath } from '@/lib/i18n';
import { alternatesFor } from '@/lib/seo';
import { LandingLayout, reactRepository } from '../_home/landing-layout';
import en from './en.json';
import ja from './ja.json';
import zh from './zh.json';
import { ReactInstallBox } from './install-box';
import { ReactDemoPlayer } from './player';
import '../_home/home.css';
import './react.css';

type Props = { params: Promise<{ lang: string }> };

const translations = { en, ja, zh };
async function content({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: translations[lang] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, t } = await content(props);
  return {
    title: 'NarraLeaf-React',
    description: t.lead,
    alternates: alternatesFor('/react', lang),
  };
}

const features = [CodeXml, Paintbrush, Zap, Box];
const benefits = [CodeXml, Box, Sparkles, Zap];

export default async function ReactPage(props: Props) {
  const { lang, t } = await content(props);
  const docs = localizedPath('/docs/narraleaf-react', lang);
  const sample = await highlight(t.code, {
    lang: 'ts',
    theme: 'github-dark',
    transformers: [
      {
        line(node, n) {
          if (n >= 7 && n <= 17) this.addClassToHast(node, 'emphasis');
        },
      },
    ],
  });
  return (
    <LandingLayout lang={lang} reactPage>
      <main className="react-page" lang={lang}>
        <section className="hero">
          <div className="hero-intro">
            <h1>
              {lang === 'zh' ? (
                <>
                  为 <span>React</span> 打造的
                  <br />
                  视觉小说框架
                </>
              ) : lang === 'ja' ? (
                <>
                  <span>React</span> でつくる
                  <br />
                  ビジュアルノベル
                </>
              ) : (
                <>
                  Visual Novel
                  <br />
                  for <span>React</span>
                </>
              )}
            </h1>
            <p>{t.lead}</p>
            <Link className="pill" href={docs}>
              {t.start}
              <ArrowRight />
            </Link>
            <ReactInstallBox label={t.install} copyLabel={t.copy} copiedLabel={t.copied} />
          </div>
          <ReactDemoPlayer
            title={lang === 'ja' ? 'NarraLeaf-React デモ' : 'NarraLeaf-React Demo'}
            src={`/${lang}/nlr-demo-frame?demo=introduction`}
          />
        </section>
        <section className="wrap" id="features">
          <h2>{t.featuresTitle}</h2>
          <p>{t.featuresIntro}</p>
          <div className="react-features">
            {t.features.map(([title, body], i) => {
              const Icon = features[i];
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
        </section>
        <section className="wrap react-ts" id="typescript">
          <div>
            <p>{t.why}</p>
            <h2>{t.confidence}</h2>
            <p>{t.typescriptIntro}</p>
            <dl>
              {t.benefits.map(([title, body], i) => {
                const Icon = benefits[i];
                return (
                  <div key={title}>
                    <dt>
                      <Icon />
                      {title}
                    </dt>
                    <dd>{body}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
          <div className="react-code">{sample}</div>
        </section>
        <section className="wrap react-start" id="start">
          <h2>{t.ready}</h2>
          <p>{t.cta}</p>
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
        </section>
      </main>
    </LandingLayout>
  );
}
