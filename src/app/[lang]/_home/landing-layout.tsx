import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Copyright } from 'lucide-react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { homepage } from './copy';
import { Cinema, HeaderTools, HeroHeader, MobileMenu } from './media';
import { githubRepoUrl } from '@/lib/layout.shared';
import { GithubLogo } from '@/components/brand-icons';
import { Wordmark } from '@/components/wordmark';
import { navBrandName, reactRoute, siteLogoPath } from '@/lib/shared';
import { topLevelNavItems, type TopLevelNavKey } from '@/lib/top-level-nav';

export const qqGroupUrl = 'https://qm.qq.com/q/VDGxgv55uw';
export const reactRepository = 'https://github.com/NarraLeaf/narraleaf-react';
export function LandingLayout({
  children,
  lang,
  reactPage = false,
  active,
  path,
  className,
  showFooter = true,
}: {
  children: React.ReactNode;
  lang: Locale;
  reactPage?: boolean;
  active?: 'react' | TopLevelNavKey;
  path?: string;
  className?: string;
  showFooter?: boolean;
}) {
  const t = homepage(lang);
  const [creditPrefix, creditArtist] = t.credit.split('©');
  const url = (path: string) => localizedPath(path, lang);
  const download = url('/download');
  const studio = url('/');
  const react = url(reactRoute);
  const project = url('/project');
  const nav = topLevelNavItems(lang);
  const current = active ?? (reactPage ? 'react' : undefined);
  const Header = HeroHeader;
  const skipLabel = { zh: '跳到主要内容', en: 'Skip to main content', ja: 'メインコンテンツへスキップ' }[lang];
  const navLabel = {
    zh: '主导航',
    en: 'Primary navigation',
    ja: 'メインナビゲーション',
  }[lang];
  const footerNavLabel = {
    zh: '页脚导航',
    en: 'Footer navigation',
    ja: 'フッターナビゲーション',
  }[lang];
  const links = (
    <>
      <Link prefetch={false} href={studio}>Studio</Link>
      <Link prefetch={false} href={react} aria-current={current === 'react' ? 'page' : undefined}>
        React
      </Link>
      <Link prefetch={false} href={project} aria-current={current === 'project' ? 'page' : undefined}>
        Project
      </Link>
      {(['docs', 'tutorials', 'blog'] as const).map((key) => {
        const item = nav.find((item) => item.key === key)!;
        return (
          <Link prefetch={false} key={key} href={item.href} aria-current={current === key ? 'page' : undefined}>
            {item.label}
          </Link>
        );
      })}
    </>
  );
  return (
    <div className={className ? `leaf-home ${className}` : 'leaf-home'}>
      <a className="skip-link" href="#main-content">
        {skipLabel}
      </a>
      <Cinema lang={lang} controls={t.controls}>
        <Header>
          <div className="bar">
            <Link prefetch={false} href={url('/')}>
              <Image src={siteLogoPath} alt="" width={26} height={26} unoptimized />
              <Wordmark />
            </Link>
            <nav aria-label={navLabel}>{links}</nav>
            <div className="bar-actions">
              <a
                href={reactPage ? reactRepository : githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="github"
              >
                <GithubLogo />
              </a>
              <HeaderTools lang={lang} path={path ?? (reactPage ? reactRoute : undefined)} />
              <Link className="pill" href={download}>
                {t.navDownload}
                <ArrowRight />
              </Link>
              <MobileMenu
                label={t.menu}
                navLabel={navLabel}
                download={
                  <Link className="menu-download" href={download}>
                    {t.navDownload}
                    <ArrowRight />
                  </Link>
                }
              >
                {links}
              </MobileMenu>
            </div>
          </div>
        </Header>
        {children}
        {showFooter && (
          <footer>
            <div>
              <Image src="/home/NarraLeaf.png" alt={navBrandName} width={140} height={31} unoptimized />
              <Image src="/home/mewbaka.svg" alt="MewBaka" width={112} height={25} unoptimized />
            </div>
            <nav aria-label={footerNavLabel}>
              <Link prefetch={false} href={studio}>Studio 2.0</Link>
              <Link prefetch={false} href={react}>NarraLeaf-React</Link>
              <Link prefetch={false} href={project}>NarraLeaf Project</Link>
              <Link prefetch={false} href={download}>{t.navDownload}</Link>
              {lang === 'zh' && (
                <a href={qqGroupUrl} target="_blank" rel="noopener noreferrer">QQ交流群</a>
              )}
            </nav>
            <div className="credits">
              {!reactPage && (
                <span>
                  {creditPrefix}
                  <Copyright aria-label="©" />
                  {creditArtist}
                </span>
              )}
              <span>
                <Copyright aria-label="©" /> 2026 NarraLeaf Project
              </span>
            </div>
          </footer>
        )}
      </Cinema>
    </div>
  );
}
