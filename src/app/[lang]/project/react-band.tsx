'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { localizedPath, type Locale } from '@/lib/i18n';
import { pathProductCopy } from './legacy-copy';
import './react-band.css';

export default function ReactBand({ lang }: { lang: Locale; version?: string | null }) {
  const t = (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
  const desc = pathProductCopy.react[lang];
  return (
    <section id="react" className="wrap project-section prb-band" aria-labelledby="react-title">
      <header className="project-section-head">
        <h2 id="react-title">NarraLeaf-React</h2>
        <p>{desc[0]}</p>
        <p>{desc[1]}</p>
        <div className="hero-links">
          <Link className="pill" href={localizedPath('/narraleaf-react', lang)}>
            {t('进入 React 专页', 'Open React page', 'React ページへ')}
            <ArrowRight aria-hidden="true" />
          </Link>
          <a
            className="pill secondary"
            href="https://www.npmjs.com/package/narraleaf-react"
            target="_blank"
            rel="noreferrer"
          >
            npm
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>
      <div className="prb-demo">
        <iframe
          loading="lazy"
          src={`/${lang}/nlr-demo-frame?demo=introduction`}
          title={`NarraLeaf-React ${t('交互演示', 'Interactive demo', 'デモ')}`}
        />
      </div>
      <p className="project-note prb-note">
        {t(
          '上方为可交互的 NarraLeaf-React 运行时演示，可直接点击推进剧情',
          'Live NarraLeaf-React runtime demo above — click to advance the story.',
          '上記は操作可能な NarraLeaf-React デモですクリックで進行できます',
        )}
      </p>
    </section>
  );
}
