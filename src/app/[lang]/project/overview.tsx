'use client';

import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import type { ProductVersions } from '@/lib/product-versions';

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
  [50, 19],
  [24, 33],
  [31, 68],
  [76, 33],
  [68, 68],
];
const productPositions: ReadonlyArray<readonly [number, number]> = [
  [17, 11],
  [83, 11],
  [83, 89],
  [17, 89],
];
const edges = consumers.flatMap((dirs, product) => dirs.map((dir) => ({ product, dir })));

export function Overview({ lang, versions }: { lang: Locale; versions: ProductVersions }) {
  const t = translate(lang);
  const url = (path: string) => localizedPath(path, lang);
  const [selected, select] = useState<number | null>(null);
  const [hovered, hover] = useState<number | null>(null);
  const [focused, focus] = useState<number | null>(null);
  const active = hovered ?? focused ?? selected;

  const products = [
    {
      index: '01',
      name: 'Studio',
      fullName: 'NarraLeaf Studio',
      version: versions.studio,
      role: t('制作与构建', 'Creation & build', '制作とビルド'),
      flow: t(
        '在 Studio 编排剧情与界面，从同一份工程读写全部目录，并构建为七端游戏。',
        'Write scenes and design interfaces in Studio, reading the whole project before building for seven targets.',
        'Studio で物語と画面を編集し、同じプロジェクトから 7 形式へビルドします。',
      ),
      intro: t(
        '可视化剧本、画布界面、600+ 蓝图与七端构建。',
        'Visual scripting, canvas UI, 600+ blueprints and builds for seven targets.',
        'ビジュアルな脚本、キャンバス UI、600 以上のブループリント、7 形式へのビルド。',
      ),
      license: 'MPL-2.0',
      platforms: 'Windows x64 / macOS Apple Silicon',
      links: [
        [t('主页', 'Home', 'ホーム'), url('/')],
        [t('下载', 'Download', 'ダウンロード'), url('/download')],
      ],
    },
    {
      index: '02',
      name: 'Team',
      fullName: 'NarraLeaf Team',
      version: versions.team,
      role: t('自托管协作', 'Self-hosted collaboration', 'セルフホスト共同制作'),
      flow: t(
        '与 Studio 双向同步，让成员批注、对比、恢复修订并维护分区权限。',
        'Sync with Studio so collaborators can annotate, compare, restore revisions and manage scoped permissions.',
        'Studio と双方向同期し、コメント、比較、復元、領域別権限を管理します。',
      ),
      intro: t(
        '私有部署项目服务器，三语 Web 控制台与分区审校。',
        'Self-hosted project server with a trilingual web console and scoped reviews.',
        '自前で運用するプロジェクトサーバー。3 言語の Web コンソールと領域別レビュー。',
      ),
      license: 'MIT',
      platforms: 'Docker / Node.js 24',
      links: [
        [t('部署文档', 'Deployment guide', '導入ガイド'), url('/docs/team/deploy')],
        [t('深入', 'Explore', '詳細'), '#team'],
      ],
    },
    {
      index: '03',
      name: 'Player',
      fullName: 'NarraLeaf Player',
      version: versions.player,
      role: t('启动器与展台', 'Launcher & kiosk', 'ランチャーと展示'),
      flow: t(
        '运行 Studio 编译出的 .nlgame，管理多部作品并支持展台锁定、复位与轮播。',
        'Run compiled .nlgame releases, manage multiple titles and lock, reset or rotate them at a booth.',
        'Studio で書き出した .nlgame を実行し、複数作品の管理や展示用ロック、リセット、ローテーションを行います。',
      ),
      intro: t(
        '运行 .nlgame 游戏包的多作品库与漫展展台模式。',
        'A multi-title library and convention kiosk for compiled .nlgame packages.',
        '.nlgame パッケージを動かす多作品ライブラリとイベント向け展示モード。',
      ),
      license: 'MPL-2.0',
      platforms: 'Windows / macOS / Android',
      links: [
        [
          t('下载', 'Download', 'ダウンロード'),
          'https://github.com/NarraLeaf/NarraLeaf-Player/releases/latest',
        ],
        [t('深入', 'Explore', '詳細'), '#player'],
      ],
    },
    {
      index: '04',
      name: 'React',
      fullName: 'NarraLeaf-React',
      version: versions.react,
      role: t('网页原生嵌入', 'Native web embedding', 'Web ネイティブ組み込み'),
      flow: t(
        '将 Studio 的故事运行时嵌入现有 React 应用，复用宿主路由、组件与状态。',
        "Embed Studio's story runtime inside an existing React app, reusing host routing, components and state.",
        'Studio のストーリーランタイムを既存の React アプリに組み込み、ルーティングやコンポーネント、状態を活用します。',
      ),
      intro: t(
        '零 Canvas 依赖的纯 TypeScript React 叙事框架。',
        'A pure TypeScript narrative framework for React with no Canvas dependency.',
        'Canvas に依存しない TypeScript 製の React ナラティブフレームワーク。',
      ),
      license: 'MPL-2.0',
      platforms: 'npm',
      links: [
        [t('专页', 'Product page', '製品ページ'), url('/narraleaf-react')],
        ['npm', 'https://www.npmjs.com/package/narraleaf-react'],
      ],
    },
  ];
  const dirs = ['story/', 'characters/', 'ui/', 'locales/', 'build.nlgame'];
  const caption =
    active === null
      ? t(
          '选择一款产品，查看它读取的工程目录。',
          'Select a product to see the project directories it reads.',
          '製品を選ぶと、読み取るプロジェクト構成を確認できます。',
        )
      : products[active].flow;
  const selectedCaption = selected === null ? '' : `${products[selected].name}: ${products[selected].flow}`;
  const dirNames = (i: number) => consumers[i].map((dir) => dirs[dir]);
  const dirSeparator = lang === 'en' ? ', ' : '、';
  const linkIcon = (href: string) =>
    href.startsWith('http') ? (
      <ArrowUpRight aria-hidden="true" />
    ) : href.startsWith('#') ? (
      <ArrowDown aria-hidden="true" />
    ) : (
      <ArrowRight aria-hidden="true" />
    );
  const titleLines =
    lang === 'zh'
      ? ['一套现代工具链，', '贯通视觉小说的', '创作、协作', '与多端交付。']
      : lang === 'ja'
        ? ['ビジュアルノベルの制作から', '共同編集、配信まで', 'ひとつのツールチェーンで。']
        : ['One toolchain.', 'Draft, collaboration and', 'multi-platform delivery.'];

  return (
    <>
      <section className="hub-hero" aria-labelledby="project-title">
        <div className="hub-wrap">
          <div className="hub-hero-top">
            <div className="hub-hero-lead">
              <p className="hub-kicker">01 / NARRALEAF PROJECT</p>
              <h1 className="hub-title" id="project-title">
                {titleLines.map((line, index) => (
                  <span key={line}>
                    {line.startsWith('multi-platform') ? (
                      <>
                        <b>multi-platform</b>
                        {line.slice('multi-platform'.length)}
                      </>
                    ) : (
                      line
                    )}
                    {lang === 'en' && index < titleLines.length - 1 ? ' ' : null}
                  </span>
                ))}
              </h1>
              <p className="hub-hero-intro">
                {t(
                  '同一个项目目录，从剧本与角色出发，经 Team 同步审校，由 Studio 构建为 .nlgame，在 Player 运行，或嵌入 React。',
                  'One project directory, from story and cast through Team review, Studio builds, Player playback and React embedding.',
                  'ひとつのプロジェクトから、Team で同期・レビューし、Studio でビルドした .nlgame を Player で実行、あるいは React に組み込みます。',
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
                {products.map(({ index, name }, i) => (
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
                    <span id={`ecosystem-desc-${i}`} className="sr-only">
                      {t('读取目录：', 'Reads directories: ', '読み取る構成: ')}
                      {dirNames(i).join(dirSeparator)}
                    </span>
                  </button>
                ))}
              </div>
              <p className="hub-map-caption">
                <span className="hub-map-caption-label">
                  {t('同源工程 / 按需消费', 'One source / Four consumers', '単一の構成 / 4 つの製品')}
                </span>
                <span>{caption}</span>
              </p>
              <p className="sr-only" role="status">
                {selectedCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="hub-products" aria-labelledby="products-title">
        <div className="hub-wrap">
          <header className="hub-section-head">
            <div>
              <p className="hub-kicker">02 / PRODUCT MATRIX</p>
              <h2 id="products-title">
                {t('四款产品，一套架构', 'Four products, one architecture', '4 つの製品、ひとつの構成')}
              </h2>
            </div>
          </header>
          <div className="hub-matrix">
            {products.map(({ index, fullName, version, role, intro, license, platforms, links }) => (
              <article key={fullName}>
                <p className="hub-product-index">
                  {index} / {role}
                </p>
                <h3>{fullName}</h3>
                <p className="hub-product-version">{version ? `${version} · ${license}` : license}</p>
                <p className="hub-product-intro">{intro}</p>
                <p className="hub-product-spec">{platforms}</p>
                <div className="hub-product-links">
                  {links.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      {...(href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                    >
                      {label}
                      {linkIcon(href)}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="hub-platforms">
            <p>
              <span>{t('Studio 运行环境', 'Studio runs on', 'Studio 動作環境')}</span>
              Windows x64 / Apple Silicon macOS
            </p>
            <p>
              <span>{t('游戏导出目标', 'Build targets', '出力先')}</span>
              Windows · macOS · Linux · Web · Player · Android · iOS
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function Workflows({ lang }: { lang: Locale }) {
  const t = translate(lang);
  const url = (path: string) => localizedPath(path, lang);
  const workflows = [
    {
      index: '01',
      title: t('个人创作者与同人作者', 'Solo creators', '個人クリエイター'),
      combination: 'Studio 2.0 → Player',
      inputLabel: t('典型输入', 'Typical input', '主な入力'),
      input: t(
        'Word / Fountain 剧本、PSD 图层、Live2D',
        'Word / Fountain scripts, PSD layers, Live2D',
        'Word / Fountain 原稿、PSD レイヤー、Live2D',
      ),
      deliveryLabel: t('交付去向', 'Delivery', '配布先'),
      delivery: t(
        '七端独立游戏，上架 Steam / BOOTH / itch.io，零抽成',
        'Seven-target standalone builds for Steam / BOOTH / itch.io, with no royalties',
        '7 形式の単体ゲームを Steam / BOOTH / itch.io で販売、ロイヤリティなし',
      ),
      cta: t('开始创作', 'Start creating', '制作を始める'),
      href: url('/docs/studio'),
    },
    {
      index: '02',
      title: t('社团与商业工作室', 'Circles & studios', 'サークル・スタジオ'),
      combination: 'Studio 2.0 + Team + Player',
      inputLabel: t('典型协同', 'Typical collaboration', '主な共同制作'),
      input: t(
        '内网私有仓、台词行批注、CSV 本地化审校',
        'Private network repository, line comments, CSV localization review',
        '社内リポジトリ、台詞の行コメント、CSV 翻訳レビュー',
      ),
      deliveryLabel: t('交付去向', 'Delivery', '配布先'),
      delivery: t(
        '同工程截断点分出体验版 / 正式版，漫展展台试玩',
        'Demo and full editions split from one cutoff, plus convention booth demos',
        '同じプロジェクトから体験版と製品版を出力し、イベントで試遊',
      ),
      cta: t('查看团队协作方案', 'View Team setup', 'Team の構成を見る'),
      href: url('/docs/team/deploy'),
    },
    {
      index: '03',
      title: t('前端团队与产品研发', 'Web & product teams', 'Web・プロダクト開発'),
      combination: t(
        'Studio（可选）+ NarraLeaf-React',
        'Studio (optional) + NarraLeaf-React',
        'Studio（任意）+ NarraLeaf-React',
      ),
      inputLabel: t('典型集成', 'Typical integration', '主な組み込み'),
      input: t(
        'React / Next.js 现有站点、宿主路由与存档',
        'Existing React / Next.js sites, host routing and saves',
        '既存の React / Next.js サイト、ルーティングとセーブ',
      ),
      deliveryLabel: t('交付去向', 'Delivery', '配布先'),
      delivery: t(
        'IP 官网互动页、情景教学或 Web 叙事产品',
        'Interactive IP sites, scenario lessons or web narrative products',
        'IP 公式サイトのインタラクティブページ、教材、Web 物語作品',
      ),
      cta: t('了解 React 嵌入方案', 'Explore React integration', 'React 組み込みを見る'),
      href: url('/docs/narraleaf-react'),
    },
  ];

  return (
    <section id="workflows" className="hub-workflows" aria-labelledby="workflows-title">
      <div className="hub-wrap">
        <header className="hub-section-head">
          <div>
            <p className="hub-kicker">05 / WORKFLOWS</p>
            <h2 id="workflows-title">
              {t('选择适合你的工作流', 'Find your workflow', 'チームに合うワークフロー')}
            </h2>
          </div>
        </header>
        <div className="hub-workflows-grid">
          {workflows.map(
            ({ index, title, combination, inputLabel, input, deliveryLabel, delivery, cta, href }) => (
              <article key={index}>
                <h3>
                  <span>{index} /</span> {title}
                </h3>
                <dl>
                  <div>
                    <dt>{t('核心组合', 'Core stack', '構成')}</dt>
                    <dd className="hub-workflow-combo">{combination}</dd>
                  </div>
                  <div>
                    <dt>{inputLabel}</dt>
                    <dd>{input}</dd>
                  </div>
                  <div>
                    <dt>{deliveryLabel}</dt>
                    <dd>{delivery}</dd>
                  </div>
                </dl>
                <a className="hub-workflow-link" href={href}>
                  {cta}
                  <ArrowRight aria-hidden="true" />
                </a>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
