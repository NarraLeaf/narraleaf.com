import { docsRoute } from './shared';
import { type Locale, i18n, localizedPath } from './i18n';

const localizedTabs = {
  en: [
    {
      title: 'Project',
      description: 'Ecosystem overview, philosophy, and how the products fit together.',
      path: 'narraleaf-project',
    },
    {
      title: 'NarraLeaf Studio',
      description: 'Zero-code authoring, editing, preview, and publishing workflows.',
      path: 'studio',
    },
    {
      title: 'NarraLeaf Player',
      description: 'Install, organize and play NarraLeaf games on desktop and Android.',
      path: 'player',
    },
    {
      title: 'NarraLeaf Team',
      description: 'Self-hosted projects, roles, reviews and collaboration.',
      path: 'team',
    },
    {
      title: 'NarraLeaf-React',
      description: 'React player docs for web embedding and custom UI.',
      path: 'narraleaf-react',
    },
  ],
  zh: [
    {
      title: 'Project',
      description: '生态总览、项目理念，以及各产品的协同方式。',
      path: 'narraleaf-project',
    },
    {
      title: 'NarraLeaf Studio',
      description: '零代码创作、编辑、预览与发布工作流。',
      path: 'studio',
    },
    {
      title: 'NarraLeaf Player',
      description: '在桌面与 Android 上安装、整理与游玩 NarraLeaf 游戏。',
      path: 'player',
    },
    {
      title: 'NarraLeaf Team',
      description: '自托管项目、角色、审阅与协作。',
      path: 'team',
    },
    {
      title: 'NarraLeaf-React',
      description: '用于网页嵌入和自定义 UI 的 React 播放器文档。',
      path: 'narraleaf-react',
    },
  ],
  ja: [
    {
      title: 'Project',
      description: 'エコシステムの概要、理念、各製品のつながり。',
      path: 'narraleaf-project',
    },
    {
      title: 'NarraLeaf Studio',
      description: 'ノーコードでの制作、編集、プレビュー、公開までのワークフロー。',
      path: 'studio',
    },
    {
      title: 'NarraLeaf Player',
      description: 'デスクトップと Android で NarraLeaf のゲームをインストールして遊ぶ。',
      path: 'player',
    },
    {
      title: 'NarraLeaf Team',
      description: 'セルフホスト型のプロジェクト、役割、レビュー、共同作業。',
      path: 'team',
    },
    {
      title: 'NarraLeaf-React',
      description: 'Web への組み込みと UI カスタマイズのための React プレイヤーのドキュメント。',
      path: 'narraleaf-react',
    },
  ],
} satisfies Record<Locale, { title: string; description: string; path: string }[]>;

/**
 * Documentation shell tabs: each tab is a separate top-level docs segment.
 * The Project overview tab lives at `/docs/narraleaf-project`.
 */
export function docsProductTabs(locale: Locale = i18n.defaultLanguage) {
  return localizedTabs[locale].map(({ path, ...tab }) => ({
    ...tab,
    url: localizedPath(`${docsRoute}/${path}`, locale),
  }));
}
