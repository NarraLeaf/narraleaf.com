import type { ReactNode } from 'react';
import type { Root } from 'fumadocs-core/page-tree';
import { DocsLayout, type DocsLayoutProps } from 'fumadocs-ui/layouts/docs';
import { localizedPath, type Locale } from '@/lib/i18n';
import { topLevelNavItems, type TopLevelNavKey } from '@/lib/top-level-nav';
import { ThemeMenu } from '../_home/media';
import { LandingLayout } from '../_home/landing-layout';
import '../_home/home.css';
import './docs.css';

/**
 * The documentation shell.
 *
 * Documentation keeps its Fumadocs reading layout — sidebar, product tabs,
 * search, table of contents and prose — while taking the site header, footer,
 * palette, typography and interaction rules from the homepage.
 *
 * Docs default to dark and let readers choose dark, light, or the system
 * preference from the sidebar footer. The homepage itself stays dark; only the
 * documentation shell is theme-aware.
 */
export function DocsShell({
  locale,
  active,
  title,
  tree,
  tabs,
  sidebar,
  children,
}: {
  locale: Locale;
  active: Extract<TopLevelNavKey, 'docs' | 'project'>;
  /** Shown in the mobile documentation bar; product layouts name their product. */
  title?: string;
  tree: Root;
  tabs?: DocsLayoutProps['tabs'];
  sidebar?: DocsLayoutProps['sidebar'];
  children: ReactNode;
}) {
  const fallbackTitle =
    topLevelNavItems(locale).find((item) => item.key === active)?.label ?? 'Docs';

  return (
    <LandingLayout
      lang={locale}
      active={active}
      className="docs-shell"
      showFooter={false}
    >
      <DocsLayout
        tree={tree}
        tabs={tabs}
        sidebar={{ prefetch: false, ...sidebar, footer: <ThemeMenu /> }}
        nav={{
          url: localizedPath('/', locale),
          title: <span className="docs-subnav-title">{title ?? fallbackTitle}</span>,
        }}
        // The homepage header owns GitHub, language and download, so the
        // sidebar keeps documentation navigation, search and the theme selector.
        githubUrl={undefined}
        i18n={false}
        themeSwitch={{ enabled: false }}
      >
        {children}
      </DocsLayout>
    </LandingLayout>
  );
}
