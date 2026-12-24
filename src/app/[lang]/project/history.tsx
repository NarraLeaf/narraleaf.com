/// <reference types="mdx" />
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { bilibiliCollectionUrl, tutorialSeries, youtubePlaylistUrl } from '@/lib/tutorials';
import en from '../../../../content/project/index.en.mdx';
import ja from '../../../../content/project/index.ja.mdx';
import zh from '../../../../content/project/index.zh.mdx';
import './history.css';

const copy = {
  en: {
    historyEyebrow: '06 / HISTORY',
    historyTitle: 'Project history',
    log: 'Read the full Studio 0.1.0–2.0.0 history',
    communityEyebrow: '07 / OPEN SOURCE',
    communityTitle: 'Licensing and community',
    principle:
      'Studio, Player and React are released under MPL-2.0; Team is released under MIT. Studio is free forever, collects no usage telemetry, takes 0% of revenue from commercial releases, and requires neither attribution nor an opening watermark. The asset encryption component is a closed-source module that may be distributed free of charge with commercial works.',
    licensing: 'Licensing details',
    code: 'Code and packages',
    community: 'Community and video',
    docs: 'Documentation overview',
    legacy: 'Maintaining a legacy NarraLeaf Desktop project?',
    archive: 'Read the archived documentation',
  },
  zh: {
    historyEyebrow: '06 / HISTORY',
    historyTitle: '项目历程',
    log: '查阅 Studio 0.1.0–2.0.0 完整演进日志',
    communityEyebrow: '07 / OPEN SOURCE',
    communityTitle: '开源与创作者契约',
    principle:
      'Studio、Player 与 React 以 MPL-2.0 开源，Team 以 MIT 开源。Studio 永久免费，无使用行为遥测，作品商业发行 0% 收入抽成，不强制要求署名或片头水印。资产加密组件为闭源模块，可随商业作品免费分发。',
    licensing: '授权说明',
    code: '代码与包',
    community: '社区与视频',
    docs: '文档总览',
    legacy: '正在维护早期 NarraLeaf Desktop？',
    archive: '查阅归档文档',
  },
  ja: {
    historyEyebrow: '06 / HISTORY',
    historyTitle: 'プロジェクトの歩み',
    log: 'Studio 0.1.0–2.0.0 の全更新履歴を見る',
    communityEyebrow: '07 / OPEN SOURCE',
    communityTitle: 'ライセンスとコミュニティ',
    principle:
      'Studio、Player、React は MPL-2.0、Team は MIT で公開されています。Studio は永久無料で、利用状況のテレメトリー収集も商用作品の収益からの手数料もありません。クレジット表記やオープニングのウォーターマークも必須ではありません。アセット暗号化コンポーネントは非公開モジュールですが、商用作品に同梱して無料で配布できます。',
    licensing: 'ライセンスの詳細',
    code: 'コードとパッケージ',
    community: 'コミュニティと動画',
    docs: 'ドキュメント一覧',
    legacy: '旧 NarraLeaf Desktop のプロジェクトを保守していますか？',
    archive: 'アーカイブドキュメントを見る',
  },
};

export default function History({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const MDX = { en, ja, zh }[lang];
  const basics = tutorialSeries(lang).find(({ series }) => series.id === 'basics')?.series;
  const codeLinks: Array<[string, string]> = [
    ['GitHub', 'https://github.com/NarraLeaf'],
    ['npm', 'https://www.npmjs.com/package/narraleaf-react'],
  ];
  const communityLinks: Array<[string, string]> = [];

  if (basics?.bilibili) {
    communityLinks.push(['Bilibili', bilibiliCollectionUrl(basics.bilibili)]);
  }
  if (basics?.playlist[lang]) {
    communityLinks.push(['YouTube', youtubePlaylistUrl(basics.playlist[lang])]);
  }
  communityLinks.push([t.docs, localizedPath('/docs', lang)]);

  return (
    <>
      <section id="history" className="ph-history" aria-labelledby="history-title">
        <div className="hub-wrap">
          <header className="ph-heading">
            <p className="ph-eyebrow">{t.historyEyebrow}</p>
            <h2 id="history-title">{t.historyTitle}</h2>
          </header>
          <MDX
            components={{
              // The marketing sections above already cover the Markdown overview.
              Overview: () => null,
              h2: () => null,
              StudioHistory: ({ children }: { children: ReactNode }) => (
                <details className="ph-log">
                  <summary>
                    <span>{t.log}</span>
                    <ChevronDown className="ph-log-arrow ph-log-arrow-closed" aria-hidden="true" />
                    <ChevronUp className="ph-log-arrow ph-log-arrow-open" aria-hidden="true" />
                  </summary>
                  <div className="ph-log-body" tabIndex={0}>
                    {children}
                  </div>
                </details>
              ),
            }}
          />
        </div>
      </section>
      <section id="community" className="ph-community" aria-labelledby="community-title">
        <div className="hub-wrap ph-community-grid">
          <div className="ph-principles">
            <header className="ph-heading">
              <p className="ph-eyebrow">{t.communityEyebrow}</p>
              <h2 id="community-title">{t.communityTitle}</h2>
            </header>
            <p>{t.principle}</p>
            <a className="ph-text-link" href={localizedPath('/docs/studio/licensing', lang)}>
              {t.licensing}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="ph-index">
            <div className="ph-index-group">
              <h3>{t.code}</h3>
              <div className="ph-index-links">
                {codeLinks.map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noreferrer">
                    {name}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="ph-index-group">
              <h3>{t.community}</h3>
              <div className="ph-index-links">
                {communityLinks.map(([name, href]) => {
                  const external = href.startsWith('http');
                  return (
                    <a
                      key={name}
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {name}
                      {external ? (
                        <ArrowUpRight aria-hidden="true" />
                      ) : (
                        <ArrowRight aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
            <p className="ph-legacy">
              {t.legacy}{' '}
              <a href={localizedPath('/docs/narraleaf/library', lang)}>
                {t.archive}
                <ArrowRight aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
