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
      title: 'NarraLeaf: Visual Novel Studio, Team Server and React Player',
      description:
        'NarraLeaf builds visual novels as software. Author and ship in NarraLeaf Studio, share a project through NarraLeaf Team, or embed the story in a React app with narraleaf-react.',
      keywords: [
        'visual novel',
        'build a visual novel',
        'visual novel development',
        'visual novel game engine',
      ],
    },
    zh: {
      title: 'NarraLeaf：视觉小说编辑器、团队服务器与 React 播放器',
      description:
        'NarraLeaf 用做软件的方式做视觉小说。在 NarraLeaf Studio 中编写、预览并交付项目，用 NarraLeaf Team 共享团队项目，也可以用 narraleaf-react 把剧情嵌进 React 应用。',
      keywords: ['视觉小说', '视觉小说开发', '制作视觉小说', '视觉小说游戏引擎'],
    },
    ja: {
      title: 'NarraLeaf：ビジュアルノベル Studio、Team サーバー、React プレイヤー',
      description:
        'NarraLeaf はビジュアルノベルをソフトウェアとして作ります。NarraLeaf Studio で制作と配布を行い、NarraLeaf Team でチームプロジェクトを共有し、narraleaf-react で React アプリに物語を組み込めます。',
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
        'Download NarraLeaf Studio, the free visual novel editor for Windows, macOS and Linux. Assets, interfaces, story, localization, team collaboration and production builds in one workspace.',
      keywords: [
        'download visual novel maker',
        'free visual novel editor',
        'visual novel editor for Windows',
        'visual novel editor for macOS',
        'visual novel editor for Linux',
      ],
    },
    zh: {
      title: '下载 NarraLeaf Studio（Windows、macOS 和 Linux）',
      description:
        '下载 NarraLeaf Studio，面向 Windows、macOS 和 Linux 的免费视觉小说编辑器。资源、界面、剧情、本地化、团队协作与正式构建都在同一个工作区里。',
      keywords: [
        '视觉小说制作软件下载',
        '免费视觉小说编辑器',
        'Windows 视觉小说编辑器',
        'macOS 视觉小说编辑器',
        'Linux 视觉小说编辑器',
      ],
    },
    ja: {
      title: 'NarraLeaf Studio をダウンロード（Windows / macOS / Linux）',
      description:
        'Windows、macOS、Linux 向けの無料ビジュアルノベルエディタ、NarraLeaf Studio をダウンロードします。アセット、インターフェース、ストーリー、ローカライズ、チーム共同編集、製品版ビルドが 1 つのワークスペースにそろっています。',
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
      title: 'The NarraLeaf Project: Studio, Team, Player and React',
      description:
        'An ecosystem for visual novel production and delivery: a zero-code Studio editor, a self-hosted Team collaboration server, a multi-game Player launcher and a React framework that share one project model.',
      keywords: [
        'visual novel toolchain',
        'NarraLeaf Project',
        'React visual novel player',
        'visual novel ecosystem',
      ],
    },
    zh: {
      title: 'NarraLeaf Project：Studio、Team、Player 与 React',
      description:
        'NarraLeaf Project 生态总览：面向视觉小说制作与交付的零代码 Studio、自托管 Team 协作服务器、Player 多游戏启动器与 NarraLeaf-React 框架，四款产品共用同一套项目模型。',
      keywords: ['视觉小说工具链', 'NarraLeaf 项目', 'React 视觉小说播放器', '视觉小说生态'],
    },
    ja: {
      title: 'NarraLeaf Project：Studio、Team、Player、React',
      description:
        'ビジュアルノベルの制作と配信を扱うエコシステムです。ノーコードの Studio、セルフホスト型の Team コラボレーションサーバー、ゲームランチャーの Player、NarraLeaf-React が 1 つのプロジェクトモデルを共有します。',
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
      title: 'NarraLeaf-React: Interactive Narrative Player for React Apps',
      description:
        'NarraLeaf-React is a TypeScript interactive narrative player framework whose primary rendering uses React DOM and CSS without a Canvas or WebGL rendering engine; it embeds in existing React projects, lets the host own saves, and excludes a visual editor and standalone app packaging',
      keywords: [
        'NarraLeaf-React',
        'React visual novel',
        'React interactive narrative',
        'embed visual novel in React',
      ],
    },
    zh: {
      title: 'NarraLeaf-React：面向 React 应用的交互叙事播放器框架',
      description:
        'NarraLeaf-React 是以 TypeScript 编写、主渲染基于 React DOM 与 CSS 的交互叙事播放器框架，不经 Canvas 或 WebGL 渲染引擎，可嵌入现有 React 项目，存档由宿主掌控，不含可视化编辑器与独立端打包能力',
      keywords: [
        'NarraLeaf-React',
        'React 视觉小说',
        'React 交互叙事',
        '在 React 中嵌入视觉小说',
      ],
    },
    ja: {
      title: 'NarraLeaf-React：React アプリ向けインタラクティブノベルプレイヤー',
      description:
        'NarraLeaf-React は TypeScript で書かれた React 向けインタラクティブノベルプレイヤーフレームワークで、メイン描画は React DOM と CSS を使い Canvas や WebGL の描画エンジンに依存せず、既存の React プロジェクトへ組み込め、セーブはホスト側が管理し、ビジュアルエディターや単体アプリのパッケージングは含みません',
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
      title: 'NarraLeaf Blog',
      description:
        'Release announcements and news from the NarraLeaf Project: NarraLeaf Studio, NarraLeaf Team and NarraLeaf-React.',
      keywords: ['NarraLeaf blog', 'NarraLeaf release', 'narraleaf-react release'],
    },
    zh: {
      title: 'NarraLeaf 博客',
      description:
        'NarraLeaf Project 的版本发布与动态，涵盖 NarraLeaf Studio、NarraLeaf Team 与 NarraLeaf-React。',
      keywords: ['NarraLeaf 博客', 'NarraLeaf 版本发布', 'narraleaf-react 更新'],
    },
    ja: {
      title: 'NarraLeaf ブログ',
      description:
        'NarraLeaf Project のリリース情報とお知らせ。NarraLeaf Studio、NarraLeaf Team、NarraLeaf-React の最新情報を掲載しています。',
      keywords: ['NarraLeaf ブログ', 'NarraLeaf リリース', 'narraleaf-react アップデート'],
    },
  },
  tutorials: {
    en: {
      title: 'NarraLeaf Studio Tutorials',
      description:
        'Video tutorials for NarraLeaf Studio. Each episode covers one task, from creating a project to building and publishing a game.',
      keywords: ['NarraLeaf Studio tutorial', 'visual novel tutorial', 'how to make a visual novel'],
    },
    zh: {
      title: 'NarraLeaf Studio 教程',
      description: 'NarraLeaf Studio 的视频教程。每集讲解一项操作，从新建项目到构建并发布游戏。',
      keywords: ['NarraLeaf Studio 教程', '视觉小说制作教程', '视觉小说怎么做'],
    },
    ja: {
      title: 'NarraLeaf Studio チュートリアル',
      description:
        'NarraLeaf Studio の動画チュートリアルです。1 回につき 1 つの作業を扱い、最初のプロジェクトの作成から、ゲームのビルドと公開までを解説します。',
      keywords: ['NarraLeaf Studio チュートリアル', 'ノベルゲームの作り方', 'ビジュアルノベル 制作 入門'],
    },
  },
};

export function landingPageSeo(key: LandingPageKey, locale: Locale): LandingPageSeo {
  return landingSeo[key][locale];
}
