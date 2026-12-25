import { type Locale } from './i18n';
import { blogRoute, downloadRoute, projectRoute, reactRoute, tutorialsRoute } from './shared';

/**
 * The pages outside the documentation tree: what each one is called in a search
 * result, and what it promises there.
 *
 * They are collected here because three places have to agree on them. The page
 * builds its `<title>` and meta description from this, the card image route
 * draws the same two strings, and the sitemap ranks the same set of paths. A
 * title that differs between the page and its card is the shape of a result
 * that reads as a redirect.
 */
export type LandingPageKey = 'home' | 'download' | 'project' | 'react' | 'blog' | 'tutorials';

export type LandingPageSeo = {
  /** The full `<title>`, product name included: these pages set it outright. */
  title: string;
  description: string;
  /** Terms this page in particular answers for, ahead of the site-wide list. */
  keywords: string[];
};

export const landingPaths: Record<LandingPageKey, string> = {
  home: '/',
  download: downloadRoute,
  project: projectRoute,
  react: reactRoute,
  blog: blogRoute,
  tutorials: tutorialsRoute,
};

const landingSeo: Record<LandingPageKey, Record<Locale, LandingPageSeo>> = {
  home: {
    en: {
      title: 'NarraLeaf Studio – Free, Open-Source Visual Novel Maker',
      description:
        'Create visual novels without coding. Write branching dialogue, design custom screens and build gameplay with 600+ blueprint nodes. No royalties on commercial games.',
      keywords: [
        'visual novel',
        'build a visual novel',
        'visual novel development',
        'visual novel game engine',
      ],
    },
    zh: {
      title: 'NarraLeaf Studio｜免费开源的零代码 Galgame 与视觉小说制作软件',
      description:
        '用 NarraLeaf Studio 编排分支剧情、设计游戏界面，用 600 多个蓝图节点搭建互动玩法。工程保存在本地，可离线创作，商业发行无需支付引擎分成。',
      keywords: ['视觉小说', '视觉小说开发', '制作视觉小说', '视觉小说游戏引擎'],
    },
    ja: {
      title: 'NarraLeaf Studio｜無料で使えるオープンソースのノベルゲーム制作ツール',
      description:
        'コードを書かずにシナリオを分岐させ、画面を自由にデザイン。600 種類以上のブループリントノードでゲームの仕組みを作れます。商用利用でもロイヤリティは不要です。',
      keywords: [
        'ビジュアルノベル',
        'ノベルゲーム開発',
        'ビジュアルノベルの作り方',
        'ノベルゲーム制作',
      ],
    },
  },
  download: {
    en: {
      title: 'Download NarraLeaf Studio for Windows, macOS and Linux',
      description:
        'Get the free visual novel editor for Windows 10 or 11, Apple silicon Macs running macOS 11 or later, or x86-64 Linux. Check system requirements and installation steps.',
      keywords: [
        'download visual novel maker',
        'free visual novel editor',
        'visual novel editor for Windows',
        'visual novel editor for macOS',
        'visual novel editor for Linux',
      ],
    },
    zh: {
      title: '免费下载 NarraLeaf Studio｜Windows、macOS 和 Linux',
      description:
        '下载适合你电脑的视觉小说编辑器，查看系统要求与安装说明。支持 Windows 10/11、搭载 Apple 芯片的 Mac（macOS 11 及以上）和 x86_64 Linux（AppImage）。',
      keywords: [
        '视觉小说制作软件下载',
        '免费视觉小说编辑器',
        'Windows 视觉小说编辑器',
        'macOS 视觉小说编辑器',
        'Linux 视觉小说编辑器',
      ],
    },
    ja: {
      title: 'NarraLeaf Studio 無料ダウンロード｜Windows・macOS・Linux',
      description:
        'ノベルゲーム制作ツールの動作環境とインストール手順を確認できます。Windows 10・11、Apple シリコン搭載 Mac（macOS 11 以降）、Linux（x86_64）に対応しています。',
      keywords: [
        'ノベルゲーム制作ソフト ダウンロード',
        '無料 ビジュアルノベル エディタ',
        'Windows ノベルゲーム制作ソフト',
        'macOS ノベルゲーム制作ソフト',
        'Linux ノベルゲーム制作ソフト',
      ],
    },
  },
  project: {
    en: {
      title: 'NarraLeaf Project – Studio, Team, Player and React',
      description:
        'Explore four tools for visual novels. Create games in Studio, collaborate on a self-hosted Team server, launch games with Player or embed stories in React.',
      keywords: [
        'visual novel toolchain',
        'NarraLeaf Project',
        'React visual novel player',
        'visual novel ecosystem',
      ],
    },
    zh: {
      title: 'NarraLeaf Project｜视觉小说制作、团队协作与游戏发布',
      description:
        '了解 NarraLeaf 的四款工具。用 Studio 制作视觉小说，搭建 Team 服务器协作，用 Player 管理和启动多款游戏，或用 NarraLeaf-React 将剧情嵌入网站。',
      keywords: ['视觉小说工具链', 'NarraLeaf 项目', 'React 视觉小说播放器', '视觉小说生态'],
    },
    ja: {
      title: 'NarraLeaf Project｜ノベルゲーム制作・共同編集・配信のためのツール',
      description:
        'Studio でのゲーム制作、セルフホスト型の Team での共同編集、Player でのゲーム管理、NarraLeaf-React での Web アプリへの組み込みを紹介します。',
      keywords: [
        'ビジュアルノベル ツールチェーン',
        'NarraLeaf Project',
        'React ビジュアルノベル プレイヤー',
        'ビジュアルノベル エコシステム',
      ],
    },
  },
  react: {
    en: {
      title: 'NarraLeaf-React – A TypeScript Visual Novel Framework for React',
      description:
        'Embed branching stories in a React app with TypeScript. Render scenes with React DOM and CSS, use your own components and manage saves in the host app.',
      keywords: [
        'NarraLeaf-React',
        'React visual novel',
        'React interactive narrative',
        'embed visual novel in React',
      ],
    },
    zh: {
      title: 'NarraLeaf-React｜用 TypeScript 在 React 应用中嵌入视觉小说',
      description:
        '用 TypeScript 编排分支剧情，通过 React DOM 和 CSS 渲染场景。可复用现有 React 组件，由宿主管理存档，无需 Canvas 或 WebGL 渲染引擎。',
      keywords: [
        'NarraLeaf-React',
        'React 视觉小说',
        'React 交互叙事',
        '在 React 中嵌入视觉小说',
      ],
    },
    ja: {
      title: 'NarraLeaf-React｜React にノベルゲームを組み込む TypeScript フレームワーク',
      description:
        'TypeScript で物語の分岐を記述し、React DOM と CSS でシーンを描画します。既存の React コンポーネントを活用し、セーブデータはアプリ側で管理できます。',
      keywords: [
        'NarraLeaf-React',
        'React ビジュアルノベル',
        'React インタラクティブノベル',
        'React アプリ ノベル 組み込み',
      ],
    },
  },
  blog: {
    en: {
      title: 'NarraLeaf Blog – Release Notes and Project News',
      description:
        'Release announcements and news from the NarraLeaf Project: NarraLeaf Studio, NarraLeaf Team and NarraLeaf-React.',
      keywords: ['NarraLeaf blog', 'NarraLeaf release', 'narraleaf-react release'],
    },
    zh: {
      title: 'NarraLeaf 博客｜版本发布与项目动态',
      description:
        'NarraLeaf Project 的版本发布与动态，涵盖 NarraLeaf Studio、NarraLeaf Team 与 NarraLeaf-React。',
      keywords: ['NarraLeaf 博客', 'NarraLeaf 版本发布', 'narraleaf-react 更新'],
    },
    ja: {
      title: 'NarraLeaf ブログ｜リリース情報と開発ニュース',
      description:
        'NarraLeaf Project のリリース情報とお知らせ。NarraLeaf Studio、NarraLeaf Team、NarraLeaf-React の最新情報を掲載しています。',
      keywords: ['NarraLeaf ブログ', 'NarraLeaf リリース', 'narraleaf-react アップデート'],
    },
  },
  tutorials: {
    en: {
      title: 'NarraLeaf Studio Tutorials',
      description:
        'Learn to make a visual novel without coding. Follow NarraLeaf Studio video tutorials from your first project to building and publishing a game.',
      keywords: ['NarraLeaf Studio tutorial', 'visual novel tutorial', 'how to make a visual novel'],
    },
    zh: {
      title: 'NarraLeaf Studio 教程',
      description:
        '跟着视频学做 Galgame 和视觉小说。从创建第一个 NarraLeaf Studio 工程开始，逐步完成游戏制作、构建与发布。',
      keywords: ['NarraLeaf Studio 教程', '视觉小说制作教程', '视觉小说怎么做'],
    },
    ja: {
      title: 'NarraLeaf Studio チュートリアル',
      description:
        'ノベルゲームの作り方を動画で解説します。NarraLeaf Studio で初めてのプロジェクトを作成し、ゲームをビルドして公開するまでを学べます。',
      keywords: ['NarraLeaf Studio チュートリアル', 'ノベルゲームの作り方', 'ビジュアルノベル 制作 入門'],
    },
  },
};

export function landingPageSeo(key: LandingPageKey, locale: Locale): LandingPageSeo {
  return landingSeo[key][locale];
}
