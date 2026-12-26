'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Fragment, useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import type { ProductVersions } from '@/lib/product-versions';
import { projectIntroCopy } from './legacy-copy';

function translate(lang: Locale) {
  return (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
}

const consumers = [
  [0, 1, 2, 3, 4],
  [0, 1, 2, 3],
  [4],
  [0, 1, 2, 3],
];
const dirPositions: ReadonlyArray<readonly [number, number]> = [
  [50, 25],
  [26.3, 35],
  [35.3, 70.2],
  [73.7, 35],
  [64.7, 70.2],
];
const productPositions: ReadonlyArray<readonly [number, number]> = [
  [21, 21],
  [79, 21],
  [79, 79],
  [21, 79],
];
const edges = consumers.flatMap((dirs, product) => dirs.map((dir) => ({ product, dir })));

export function Overview({ lang, versions }: { lang: Locale; versions: ProductVersions }) {
  const t = translate(lang);
  const [selected, select] = useState<number | null>(null);
  const [hovered, hover] = useState<number | null>(null);
  const [focused, focus] = useState<number | null>(null);
  const active = hovered ?? focused ?? selected;

  const products = [
    {
      index: '01',
      name: 'Studio',
      version: versions.studio,
      flow: t(
        '在 Studio 编排剧情与界面，从同一份工程读写全部目录，并构建为七端游戏',
        'Write scenes and design interfaces in Studio, reading the whole project before building for seven targets.',
        'Studio で物語と画面を編集し、同じプロジェクトから 7 形式へビルドします',
      ),
    },
    {
      index: '02',
      name: 'Team',
      version: versions.team,
      flow: t(
        '与 Studio 双向同步，让成员批注、对比、恢复修订并维护分区权限',
        'Sync with Studio so collaborators can annotate, compare, restore revisions and manage scoped permissions.',
        'Studio と双方向同期し、コメント、比較、復元、領域別権限を管理します',
      ),
    },
    {
      index: '03',
      name: 'Player',
      version: versions.player,
      flow: t(
        '运行 Studio 编译出的 .nlgame，管理多部作品并支持展台锁定、复位与轮播',
        'Run compiled .nlgame releases, manage multiple titles and lock, reset or rotate them at a booth.',
        'Studio で書き出した .nlgame を実行し、複数作品の管理や展示用ロック、リセット、ローテーションを行います',
      ),
    },
    {
      index: '04',
      name: 'React',
      version: versions.react,
      flow: t(
        '将 Studio 的故事运行时嵌入现有 React 应用，复用宿主路由、组件与状态',
        "Embed Studio's story runtime inside an existing React app, reusing host routing, components and state.",
        'Studio のストーリーランタイムを既存の React アプリに組み込み、ルーティングやコンポーネント、状態を活用します',
      ),
    },
  ];
  const dirs = ['story/', 'characters/', 'ui/', 'locales/', 'build.nlgame'];
  const caption =
    active === null
      ? t(
          '悬停、聚焦或点击产品，追踪它读取的工程目录',
          'Hover, focus or select a product to trace the project directories it reads.',
          '製品にカーソルを合わせるか選択して、読み取るプロジェクト構成を確認します',
        )
      : products[active].flow;
  const selectedCaption = selected === null ? '' : `${products[selected].name}: ${products[selected].flow}`;
  const dirNames = (i: number) => consumers[i].map((dir) => dirs[dir]);
  const dirSeparator = lang === 'en' ? ', ' : '、';
  const titleLines =
    lang === 'zh'
      ? ['一套现代工具链', '贯通视觉小说的', '创作、协作', '与多端交付']
      : lang === 'ja'
        ? ['ビジュアルノベルの制作から', '共同編集、配信まで', 'ひとつのツールチェーンで']
        : ['One toolchain.', 'Draft, collaboration and', 'multi-platform delivery.'];

  return (
    <>
      <section className="hero project-hero" aria-labelledby="project-title">
        <div className="hero-intro">
          <h1 id="project-title">
            {titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}
                {index === titleLines.length - 1 ? <span>{line}</span> : line}
                {lang === 'zh' && index === 0 && <span className="project-comma">，</span>}
              </Fragment>
            ))}
          </h1>
          <p>
            {t(
              'NarraLeaf Project 提供四款视觉小说工具，用 Studio 零代码创作，用自托管的 Team 协作审校，用 Player 运行 .nlgame 游戏包，或用 NarraLeaf-React 把故事嵌入网页',
              'NarraLeaf Project offers four tools for visual novels. Create games without code in Studio, review changes on a self-hosted Team server, run .nlgame files in Player or embed stories in web apps with NarraLeaf-React.',
              'NarraLeaf Project はノベルゲーム向けの 4 つのツールを提供します。Studio でコードを書かずに制作し、自前の Team サーバーで変更をレビューできます。Player で .nlgame ファイルを実行したり、NarraLeaf-React で物語を Web アプリに組み込んだりできます。',
            )}
          </p>
        </div>

        <div className="hub-hero-side">
          <div
            className="hub-map"
            role="group"
            aria-label={t(
              '依赖星图：产品与工程目录',
              'Dependency star map: products and project directories',
              '依存関係の星図：製品とプロジェクト構成',
            )}
          >
            <svg
              className="hub-map-edges"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="25" />
              <circle cx="50" cy="50" r="41" />
              {edges.map(({ product, dir }) => (
                <line
                  key={`${product}-${dir}`}
                  x1={productPositions[product][0]}
                  y1={productPositions[product][1]}
                  x2={dirPositions[dir][0]}
                  y2={dirPositions[dir][1]}
                  data-state={active === null ? 'rest' : active === product ? 'on' : 'off'}
                />
              ))}
            </svg>
            <div className="hub-map-root">
              <span className="hub-map-root-label">PROJECT ROOT</span>
              <span className="hub-map-root-name">my-visual-novel/</span>
            </div>
            {dirs.map((name, i) => (
              <span
                key={name}
                className="hub-map-dir"
                data-lit={active === null || consumers[active].includes(i)}
                data-focus={active !== null && consumers[active].includes(i)}
                style={{ left: `${dirPositions[i][0]}%`, top: `${dirPositions[i][1]}%` }}
              >
                {name}
              </span>
            ))}
            {products.map(({ index, name, version }, i) => (
              <button
                key={name}
                type="button"
                className="hub-map-node"
                aria-pressed={selected === i}
                aria-describedby={`ecosystem-desc-${i}`}
                data-lit={active === null || active === i}
                style={{ left: `${productPositions[i][0]}%`, top: `${productPositions[i][1]}%` }}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') hover(i);
                }}
                onPointerLeave={() => hover(null)}
                onFocus={() => focus(i)}
                onBlur={() => focus((cur) => (cur === i ? null : cur))}
                onClick={() => select((cur) => (cur === i ? null : i))}
              >
                <span className="hub-map-node-star" aria-hidden="true" />
                <span className="hub-map-node-index" aria-hidden="true">
                  {index}
                </span>
                <strong>{name}</strong>
                {version ? <em>{version}</em> : null}
                <span id={`ecosystem-desc-${i}`} className="sr-only">
                  {t('读取目录：', 'Reads directories: ', '読み取る構成: ')}
                  {dirNames(i).join(dirSeparator)}
                </span>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {selectedCaption}
          </p>
        </div>
      </section>

      <ProjectAbout lang={lang} />
    </>
  );
}

export function ProjectAbout({ lang }: { lang: Locale }) {
  const copy = projectIntroCopy[lang];
  return (
    <section id="about" className="wrap project-section" aria-labelledby="about-intro-title">
      <header className="project-section-head">
        <h2 id="about-intro-title" className="project-about-title">
          {copy.introTitle}
          {lang === 'en' && ' '}
          {copy.philosophyTitleTail}
        </h2>
        <p>{copy.tagline}</p>
      </header>
      <div className="project-prose">
        {copy.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>{copy.philosophyLead}</p>
        <p className="project-label">{copy.philosophyLabel}</p>
        <ul className="project-principles">
          {copy.principles.map((item, i) => (
            <li key={item}>
              <span className="project-principle-num" aria-hidden="true">
                0{i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>{copy.philosophyOutro}</p>
        <Link className="text-link" href={localizedPath('/docs/narraleaf-project', lang)}>
          {copy.readDoc}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function Workflows({ lang }: { lang: Locale }) {
  const t = translate(lang);
  const url = (path: string) => localizedPath(path, lang);
  const workflows = [
    {
      index: '01',
      title: t('个人创作者与同人作者', 'Solo creators', '個人クリエイター'),
      inputLabel: t('素材输入', 'Input', '入力'),
      input: t('Word / Fountain 剧本、PSD 图层、Live2D', 'Word / Fountain, PSD layers, Live2D', 'Word / Fountain、PSD、Live2D'),
      steps: [
        [t('剧本与立绘导入', 'Import scripts & cast', '脚本と立ち絵の取込'), t('从 Word、Fountain、PSD 或 Live2D 整理素材', 'Gather material from Word, Fountain, PSD or Live2D', 'Word、Fountain、PSD、Live2D から素材を整理')],
        ['Studio 2.0', t('在可视化环境编排场景、指令与界面', 'Arrange scenes, directives and UI visually', 'シーン、指示、UI をビジュアルに構成')],
        [t('构建七端 .nlgame', 'Build 7 targets', '7 形式へビルド'), t('同一工程输出桌面、Web、移动端与 Player', 'Export desktop, web, mobile and Player from one project', '同じプロジェクトから各環境と Player へ出力')],
        [t('上架 Steam / BOOTH / itch.io', 'Ship to Steam / BOOTH / itch.io', 'Steam / BOOTH / itch.io へ配信'), t('生成可交付版本并发布到目标平台', 'Produce a release build and publish to target stores', '配布用ビルドを作成して各ストアへ公開')],
      ],
      cta: t('开始创作', 'Start creating', '制作を始める'),
      href: url('/docs/studio'),
    },
    {
      index: '02',
      title: t('社团与商业工作室', 'Circles & studios', 'サークル・スタジオ'),
      inputLabel: t('协作方式', 'Collaboration', '共同制作'),
      input: t('内网私有仓、台词行批注、CSV 本地化审校', 'Private repo, line comments, CSV review', '社内リポジトリ、行コメント、CSV レビュー'),
      steps: [
        ['Studio 2.0', t('创作者维护剧本、美术与界面', 'Creators maintain story, art and UI', '制作者が脚本、素材、UI を管理')],
        ['Team 1.1.7', t('成员逐行批注、审阅修订并管理权限', 'Review line by line, compare revisions and manage access', '行コメント、改訂レビュー、権限管理を実施')],
        [t('截断点分出版本', 'Cutoff build variants', '切り詰め版の分岐'), t('按章节或发布范围切出不同版本', 'Cut variants by chapter or release scope', '章や公開範囲ごとに版を分岐')],
        [t('Player 正式版 / 展台试玩', 'Player release & booth demo', 'Player 製品版・展示試遊'), t('运行成品包或用于展会现场演示', 'Run release builds or exhibit them at an event', '完成パッケージを実行し、イベントで展示')],
      ],
      cta: t('查看团队协作方案', 'View Team setup', 'Team の構成を見る'),
      href: url('/docs/team/deploy'),
    },
    {
      index: '03',
      title: t('前端团队与产品研发', 'Web & product teams', 'Web・プロダクト開発'),
      inputLabel: t('集成环境', 'Environment', '統合環境'),
      input: t('React / Next.js 现有站点、宿主路由与存档', 'Existing React / Next.js app, routing & saves', '既存の React / Next.js、ルーティングとセーブ'),
      steps: [
        [t('Studio（可选编排）', 'Studio (optional)', 'Studio（任意）'), t('保留可视化脚本与素材作为内容源', 'Keep visual scripts and assets as the content source', 'ビジュアル脚本と素材をコンテンツ源として保持')],
        ['NarraLeaf-React', t('在宿主应用中加载故事运行时', 'Load the story runtime inside the host app', 'ホストアプリ内でストーリーランタイムを読み込み')],
        [t('嵌入宿主路由与 UI', 'Embed into host UI & routes', 'ホスト UI に組込'), t('复用现有路由、组件与状态', 'Reuse existing routes, components and state', '既存のルート、コンポーネント、状態を再利用')],
        [t('IP 官网互动 / Web 叙事产品', 'Interactive IP sites & web stories', 'IP サイト・Web 物語'), t('将互动故事直接交付到 Web', 'Deliver interactive stories directly to the web', 'インタラクティブな物語を Web へ直接配信')],
      ],
      cta: t('了解 React 嵌入方案', 'Explore React integration', 'React 組み込みを見る'),
      href: url('/docs/narraleaf-react'),
    },
  ];

  return (
    <section id="workflows" className="wrap project-section" aria-labelledby="workflows-title">
      <header className="project-section-head">
        <h2 id="workflows-title">
          {t('选择适合你的工作流', 'Find your workflow', 'チームに合うワークフロー')}
        </h2>
        <p>
          {t(
            '这些路径是同一项目生态中的兼容组成部分；团队可以从其中一条路径开始，并随着项目变得更技术化、更协作化或更接近发布，逐步采用其他部分',
            'These paths are compatible parts of one project ecosystem. A team can start with one path and adopt more as the project becomes more technical, collaborative or release-oriented',
            'これらの道筋は同じプロジェクト生態系を構成する互換性のある要素です；チームは 1 つの道筋から始め、プロジェクトの技術化・共同化・公開に合わせて他の要素を段階的に採用できます',
          )}
        </p>
      </header>
      <div className="hub-paths">
        {workflows.map(({ index, title, inputLabel, input, steps, cta, href }) => (
          <article key={index} className="project-card hub-path">
            <div className="hub-path-head">
              <span className="project-meta hub-path-index" aria-hidden="true">
                {index}
              </span>
              <h3>{title}</h3>
            </div>
            <div className="hub-path-input">
              <span className="project-meta hub-path-label">{inputLabel}</span>
              <p>{input}</p>
            </div>
            <ol className="hub-path-track" aria-label={t('工作流路径', 'Workflow path', 'ワークフロー経路')}>
              {steps.map(([step, detail]) => (
                <li key={step}>
                  <span className="hub-path-node" aria-hidden="true" />
                  <span className="hub-path-step">
                    <strong>{step}</strong>
                    <span> —— {detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link className="text-link hub-workflow-link" href={href}>
              {cta}
              <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
