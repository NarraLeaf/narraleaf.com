'use client';

import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { useImagePreview } from '../_home/media';
import { pathProductCopy } from './legacy-copy';
import './studio.css';

const shots = [
  {
    file: 'story-editor',
    zh: '可视化剧情编辑',
    en: 'Visual story editor',
    ja: 'ビジュアル脚本編集',
    detailZh: '在场景与指令之间编排故事流程',
    detailEn: 'Compose scenes and directives in one flow',
    detailJa: 'シーンと指示で物語を組み立てる',
  },
  {
    file: 'ui-editor',
    zh: '画布界面设计',
    en: 'Canvas UI editor',
    ja: 'キャンバス UI 編集',
    detailZh: '直接在设计画布中摆放与调整界面',
    detailEn: 'Place and tune screens directly on canvas',
    detailJa: 'キャンバス上で画面を直接配置',
  },
  {
    file: 'blueprint',
    zh: '600+ 蓝图逻辑',
    en: '600+ blueprint nodes',
    ja: '600 以上のブループリント',
    detailZh: '零代码搭建分支、数值与演出逻辑',
    detailEn: 'Build branches, variables and effects visually',
    detailJa: '分岐・数値・演出をノードで構築',
  },
  {
    file: 'build-dialog',
    zh: '七端一键构建',
    en: 'Seven-target build',
    ja: '7 形式ビルド',
    detailZh: '同一工程输出桌面、Web、Player 与移动端',
    detailEn: 'Export desktop, Web, Player and mobile from one project',
    detailJa: '同一プロジェクトから各プラットフォームへ出力',
  },
] as const;

export default function Studio({ lang }: { lang: Locale; version?: string | null }) {
  const t = (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
  const previewImage = useImagePreview();
  const [index, setIndex] = useState(0);
  const current = shots[index];
  const imageLocale = lang === 'zh' ? 'zh' : 'en';
  const src = `/static/img/docs/studio/${imageLocale}/${current.file}.webp`;
  const label = t(current.zh, current.en, current.ja);
  const desc = pathProductCopy.studio[lang];
  const docs = localizedPath('/docs/studio', lang);
  const download = localizedPath('/download', lang);

  return (
    <section id="studio" className="wrap project-section pst-band" aria-labelledby="studio-title">
      <header className="project-section-head">
        <h2 id="studio-title">NarraLeaf Studio</h2>
        <p>{desc[0]}</p>
        <p>{desc[1]}</p>
        {lang === 'ja' && (
          <p className="project-note">スクリーンショットは English 版の画面です</p>
        )}
        <div className="hero-links">
          <Link className="pill" href={download}>
            {t('下载 Studio', 'Download Studio', 'Studio をダウンロード')}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="pill secondary" href={docs}>
            {t('阅读 Studio 文档', 'Read Studio docs', 'Studio ドキュメント')}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </header>

      <figure className="pst-stage">
        <button
          type="button"
          className="pst-shot"
          aria-label={`${t('放大查看', 'Enlarge', '拡大表示')}：NarraLeaf Studio · ${label}`}
          onClick={() => previewImage(src, `NarraLeaf Studio · ${label}`, label)}
        >
          <Image unoptimized fill src={src} alt={`NarraLeaf Studio · ${label}`} />
          <span className="pst-zoom" aria-hidden="true">
            <Maximize2 />
          </span>
        </button>
        <figcaption className="pst-caption">
          <strong>{label}</strong>
          <span>{t(current.detailZh, current.detailEn, current.detailJa)}</span>
        </figcaption>
        <div
          className="pst-tabs"
          role="group"
          aria-label={t('切换 Studio 功能画面', 'Switch Studio view', 'Studio の表示を切り替える')}
        >
          {shots.map((shot, i) => (
            <button
              key={shot.file}
              type="button"
              className="project-card pst-tab"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="pst-tab-num">0{i + 1}</span>
              <strong>{t(shot.zh, shot.en, shot.ja)}</strong>
              <span>{t(shot.detailZh, shot.detailEn, shot.detailJa)}</span>
            </button>
          ))}
        </div>
      </figure>
    </section>
  );
}
