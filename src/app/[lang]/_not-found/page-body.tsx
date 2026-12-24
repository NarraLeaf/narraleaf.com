import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';
import { LandingLayout } from '../_home/landing-layout';
import '../_home/home.css';
import './not-found.css';

const copyByLocale = {
  en: {
    title: 'Page not found',
    body: 'The page may have moved, or the address may be mistyped.',
    home: 'Back to home',
    docs: 'Browse the documentation',
  },
  zh: {
    title: '找不到这个页面',
    body: '页面可能已经移动，或者网址有误。',
    home: '返回首页',
    docs: '查看文档',
  },
  ja: {
    title: 'ページが見つかりません',
    body: 'ページが移動したか、URL が間違っている可能性があります。',
    home: 'ホームに戻る',
    docs: 'ドキュメントを見る',
  },
} satisfies Record<Locale, Record<'title' | 'body' | 'home' | 'docs', string>>;

export default function NotFoundPage({ lang }: { lang: Locale }) {
  const copy = copyByLocale[lang];

  return (
    <LandingLayout lang={lang}>
      <main className="not-found-page" lang={lang}>
        <p className="not-found-code">404</p>
        <h1>{copy.title}</h1>
        <p>{copy.body}</p>
        <div className="hero-links">
          <Link className="pill" href={localizedPath('/', lang)}>
            {copy.home}
            <ArrowRight />
          </Link>
          <Link className="pill secondary" href={localizedPath(docsRoute, lang)}>
            {copy.docs}
          </Link>
        </div>
      </main>
    </LandingLayout>
  );
}
