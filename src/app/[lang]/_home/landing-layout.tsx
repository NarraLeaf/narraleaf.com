import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Copyright } from 'lucide-react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { homepage } from './copy';
import { Cinema, HeaderTools, MobileMenu } from './media';
import { githubRepoUrl } from '@/lib/layout.shared';
import { GithubLogo } from '@/components/brand-icons';
import { reactRoute, siteLogoPath } from '@/lib/shared';
import { topLevelNavItems, type TopLevelNavKey } from '@/lib/top-level-nav';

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
  const studio = reactPage ? url('/') : url('/docs/studio');
  const react = url(reactRoute);
  const project = url('/project');
  const nav = topLevelNavItems(lang);
  const current = active ?? (reactPage ? 'react' : undefined);
  const links = (
    <>
      <Link href={studio}>Studio</Link>
      <Link href={react} aria-current={current === 'react' ? 'page' : undefined}>
        React
      </Link>
      <Link href={project} aria-current={current === 'project' ? 'page' : undefined}>
        Project
      </Link>
      {(['docs', 'tutorials', 'blog'] as const).map((key) => {
        const item = nav.find((item) => item.key === key)!;
        return (
          <Link key={key} href={item.href} aria-current={current === key ? 'page' : undefined}>
            {item.label}
          </Link>
        );
      })}
    </>
  );
  return (
    <div className={className ? `leaf-home ${className}` : 'leaf-home'}>
      <Cinema lang={lang} controls={t.controls}>
        <header>
          <div className="bar">
            <Link href={url('/')}>
              <Image src={siteLogoPath} alt="" width={26} height={26} unoptimized />
              NarraLeaf
            </Link>
            <nav>{links}</nav>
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
              <MobileMenu label={t.menu}>
                {links}
                {/* Shown where the bar has no room for the download button. */}
                <Link className="menu-download" href={download}>
                  {t.navDownload}
                  <ArrowRight />
                </Link>
              </MobileMenu>
            </div>
          </div>
        </header>
        {children}
        {showFooter && (
          <footer>
            <div>
              <Image src="/home/NarraLeaf.png" alt="NarraLeaf" width={140} height={31} unoptimized />
              <Image src="/home/mewbaka.svg" alt="MewBaka" width={112} height={25} unoptimized />
            </div>
            <nav>
              <Link href={studio}>Studio 2.0</Link>
              <Link href={react}>NarraLeaf-React</Link>
              <Link href={project}>NarraLeaf Project</Link>
              <Link href={download}>{t.navDownload}</Link>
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
