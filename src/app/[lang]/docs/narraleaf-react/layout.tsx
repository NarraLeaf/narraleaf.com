import { source } from '@/lib/source';
import { buildSectionPageTree } from '@/lib/docs-section-tree';
import { docsProductTabs } from '@/lib/docs-product-tabs';
import { type Locale } from '@/lib/i18n';
import { DocsShell } from '../docs-shell';

export default async function Layout({ children, params }: LayoutProps<'/[lang]/docs/narraleaf-react'>) {
  const { lang } = await params;
  const locale = lang as Locale;
  const tree = buildSectionPageTree(source.getPageTree(locale), 'narraleaf-react', locale);

  return (
    <DocsShell
      locale={locale}
      active="docs"
      title="NarraLeaf-React"
      tree={tree}
      tabs={[...docsProductTabs(locale)]}
    >
      {children}
    </DocsShell>
  );
}
