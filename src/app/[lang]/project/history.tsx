/// <reference types="mdx" />
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { bilibiliCollectionUrl, tutorialSeries, youtubePlaylistUrl } from '@/lib/tutorials';
import { historyData } from './history-data';
import './history.css';

const copy = {
  en: {
    historyEyebrow: '06 / HISTORY',
    historyTitle: 'Project history',
    historySubtitle: 'Long-term maintenance, dependable use',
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
    historySubtitle: '长期维护，稳定使用',
    log: '查阅 Studio 0.1.0–2.0.0 完整演进日志',
    communityEyebrow: '07 / OPEN SOURCE',
    communityTitle: '开源与创作者契约',
    principle:
      'Studio、Player 与 React 以 MPL-2.0 开源，Team 以 MIT 开源；Studio 永久免费，无使用行为遥测，作品商业发行 0% 收入抽成，不强制要求署名或片头水印；资产加密组件为闭源模块，可随商业作品免费分发',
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
    historySubtitle: '長期的なメンテナンスと安定した運用',
    log: 'Studio 0.1.0–2.0.0 の全更新履歴を見る',
    communityEyebrow: '07 / OPEN SOURCE',
    communityTitle: 'ライセンスとコミュニティ',
    principle:
      'Studio、Player、React は MPL-2.0、Team は MIT で公開されています；Studio は永久無料で、利用状況のテレメトリー収集も商用作品の収益からの手数料もありません；クレジット表記やオープニングのウォーターマークも必須ではありません；アセット暗号化コンポーネントは非公開モジュールですが、商用作品に同梱して無料で配布できます',
    licensing: 'ライセンスの詳細',
    code: 'コードとパッケージ',
    community: 'コミュニティと動画',
    docs: 'ドキュメント一覧',
    legacy: '旧 NarraLeaf Desktop のプロジェクトを保守していますか？',
    archive: 'アーカイブドキュメントを見る',
  },
};


function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export default function History({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const hist = historyData[lang];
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
      <section id="history" className="wrap project-section ph-history" aria-labelledby="history-title">
        <header className="project-section-head">
          <h2 id="history-title">{t.historyTitle}</h2>
          <p>{t.historySubtitle}</p>
        </header>
          <ol>
            {hist.milestones.map((item, i) => {
              const match = item.match(/^\*\*([^*]+)\*\*[:.：]?\s*([\s\S]*)$/);
              const date = match ? match[1].replace(/[.：:]$/, '') : item;
              const body = match ? match[2] : '';
              return (
                <li key={date}>
                  <strong>{date}</strong>
                  <span className="ph-tl-body">{body}</span>
                  <span data-product={hist.tags[i]}>{hist.tags[i]}</span>
                </li>
              );
            })}
          </ol>
          <details className="ph-log">
            <summary>
              <span>{t.log}</span>
              <ChevronDown className="ph-log-arrow ph-log-arrow-closed" aria-hidden="true" />
              <ChevronUp className="ph-log-arrow ph-log-arrow-open" aria-hidden="true" />
            </summary>
            <div className="ph-log-body" tabIndex={0}>
              {hist.logMarkdown.split(/\n\n+/).map((block, idx) => {
                const lines = block.split('\n').filter(Boolean);
                if (block.startsWith('### ')) {
                  return <h3 key={idx}>{block.slice(4)}</h3>;
                }
                if (lines.every((l) => l.startsWith('- '))) {
                  return (
                    <ul key={idx}>
                      {lines.map((l) => (
                        <li key={l}>{renderInline(l.slice(2))}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx}>{renderInline(block)}</p>;
              })}
            </div>
          </details>
      </section>
      <section id="community" className="wrap project-section ph-community" aria-labelledby="community-title">
        <div className="ph-community-grid">
          <div className="ph-principles">
            <h2 id="community-title">{t.communityTitle}</h2>
            <p>{t.principle}</p>
            <a className="text-link" href={localizedPath('/docs/studio/licensing', lang)}>
              {t.licensing}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="ph-index">
            <div className="ph-index-group project-card">
              <h3>{t.code}</h3>
              <div className="ph-index-links">
                {codeLinks.map(([name, href]) => (
                  <a className="text-link" key={name} href={href} target="_blank" rel="noreferrer">
                    {name}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="ph-index-group project-card">
              <h3>{t.community}</h3>
              <div className="ph-index-links">
                {communityLinks.map(([name, href]) => {
                  const external = href.startsWith('http');
                  return (
                    <a
                      className="text-link"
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
              <a className="text-link" href={localizedPath('/docs/narraleaf/library', lang)}>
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
