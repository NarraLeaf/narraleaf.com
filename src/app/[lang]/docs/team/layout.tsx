import { source } from '@/lib/source';
import { buildSectionPageTree } from '@/lib/docs-section-tree';
import { docsProductTabs } from '@/lib/docs-product-tabs';
import { type Locale } from '@/lib/i18n';
import { DocsShell } from '../docs-shell';

export default async function Layout({ children, params }: LayoutProps<'/[lang]/docs/team'>) {
  const { lang } = await params;
  const locale = lang as Locale;
  const tree = buildSectionPageTree(source.getPageTree(locale), 'team', locale);

  return (
    <DocsShell
      locale={locale}
      active="docs"
      title="NarraLeaf Team"
      tree={tree}
      tabs={[...docsProductTabs(locale)]}
    >
      {children}
    </DocsShell>
  );
}
