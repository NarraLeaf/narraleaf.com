'use client';

import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { useImagePreview } from '../_home/media';
import './player.css';

export default function Player({ lang, version }: { lang: Locale; version: string | null }) {
  const t = (zh: string, en: string, ja: string) => (lang === 'zh' ? zh : lang === 'ja' ? ja : en);
  const previewImage = useImagePreview();
  const [mode, setMode] = useState<'library' | 'booth'>('library');
  const imageLocale = lang === 'zh' ? 'zh' : 'en';
  const titleNode =
    lang === 'zh' ? (
      <>
        一次安装，收藏并展出<span className="ppl-title-keep">每一部 NarraLeaf 作品。</span>
      </>
    ) : lang === 'ja' ? (
      <>
        一度のインストールで、すべての{' '}
        <span className="ppl-title-keep">NarraLeaf 作品を</span>集め、展示する。
      </>
    ) : (
      <>
        Install once. Collect and show every{' '}
        <span className="ppl-title-keep">NarraLeaf work.</span>
      </>
    );
  const modes = [
    {
      id: 'library',
      label: t('玩家游戏库', 'Player library', 'プレイヤーライブラリ'),
      image: `/static/img/docs/player/${imageLocale}/library-overview.webp`,
      alt: t(
        'NarraLeaf Player 的游戏库：按组排列的游戏磁贴，侧栏显示游戏库、展台模式与最近游玩。',
        'NarraLeaf Player game library with grouped game tiles and a sidebar for the library, booth mode and recently played games.',
        'NarraLeaf Player のゲームライブラリ。グループ分けされたゲームのタイルと、ライブラリ、展示モード、最近遊んだゲームを表示するサイドバー。',
      ),
      previewLabel: t(
        'NarraLeaf Player · 玩家游戏库',
        'NarraLeaf Player · Player library',
        'NarraLeaf Player · プレイヤーライブラリ',
      ),
    },
    {
      id: 'booth',
      label: t(
        '漫展展台模式 · Kiosk',
        'Convention booth mode · Kiosk',
        'イベント展示モード · Kiosk',
      ),
      image: `/static/img/docs/player/${imageLocale}/booth-mode.webp`,
      alt: t(
        'NarraLeaf Player 的漫展展台模式设置：全屏锁定、密码退出、无操作自动重置与多作品轮播。',
        'NarraLeaf Player convention booth settings for fullscreen lock, password-protected exit, idle reset and multi-game rotation.',
        'NarraLeaf Player のイベント展示モード設定。全画面ロック、パスワード付き終了、無操作リセット、複数作品の巡回。',
      ),
      previewLabel: t(
        'NarraLeaf Player · 漫展展台模式',
        'NarraLeaf Player · Convention booth mode',
        'NarraLeaf Player · イベント展示モード',
      ),
    },
  ] as const;

  return (
    <section id="player" className="ppl-band" aria-labelledby="player-title">
      <div className="ppl-inner">
        <header className="ppl-head">
          <div className="ppl-meta">
            <span className="ppl-eyebrow">04 / NARRALEAF PLAYER</span>
            <span className="ppl-version">
              {version ? `${version} · ` : null}WINDOWS · MACOS · ANDROID
            </span>
          </div>
          <h2 id="player-title">{titleNode}</h2>
          <p className="ppl-lede">
            {t('只运行 Studio 编译出的 ', 'Runs only compiled ', 'Studio でビルドした ')}
            <code>.nlgame</code>
            {t(
              ' 成品包，不暴露工程源码。',
              ' packages exported by Studio, without exposing editable project source.',
              ' 完成パッケージのみを実行し、編集用プロジェクトのソースは公開しません。',
            )}
          </p>
          {lang === 'ja' && (
            <p className="ppl-locale-note">スクリーンショットは English 版の画面です。</p>
          )}
        </header>

        <div
          className="ppl-toggle"
          role="group"
          aria-label={t('切换 Player 展示内容', 'Switch Player view', 'Player の表示を切り替える')}
        >
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mode === item.id}
              aria-controls="player-stage"
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div id="player-stage" className="ppl-stage-frame">
          {modes.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="ppl-stage-slide"
                data-active={active ? 'true' : 'false'}
                aria-hidden={!active}
                tabIndex={active ? 0 : -1}
                aria-label={`${t('放大查看：', 'Enlarge: ', '拡大表示：')}${item.previewLabel}`}
                aria-describedby={`player-desc-${item.id}`}
                onClick={() => previewImage(item.image, item.previewLabel, item.alt)}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1280px) calc(100vw - 40px), 1240px"
                />
                <span className="ppl-zoom" aria-hidden="true">
                  <Maximize2 />
                </span>
                <span id={`player-desc-${item.id}`} className="sr-only">
                  {item.alt}
                </span>
              </button>
            );
          })}
        </div>

        <div className="ppl-details">
          <div className="ppl-detail">
            <h3>{t('01 / 面向玩家', '01 / FOR PLAYERS', '01 / プレイヤー向け')}</h3>
            <p>
              {lang === 'zh' && (
                <>
                  用可调整大小、拖动排序的磁贴库整理作品；把 <code>.nlgame</code>{' '}
                  拖入窗口即可安装，并在安装时校验发行者签名。PC 与 Android 可双向互导存档。
                </>
              )}
              {lang === 'en' && (
                <>
                  Organise works in a resizable, sortable tile library. Drop a <code>.nlgame</code>{' '}
                  onto the window to install it, with publisher signature verification during
                  installation. Transfer saves in both directions between PC and Android.
                </>
              )}
              {lang === 'ja' && (
                <>
                  サイズ変更と並べ替えができるタイルライブラリで作品を整理。{' '}
                  <code>.nlgame</code>{' '}
                  をウィンドウにドロップするとインストールされ、インストール時に発行者署名を検証します。PC
                  と Android 間でセーブを双方向に移行できます。
                </>
              )}
            </p>
          </div>

          <div className="ppl-detail">
            <h3>
              {t(
                '02 / 面向线下展会与同人摊位',
                '02 / FOR CONVENTIONS & DOJIN BOOTHS',
                '02 / イベント・同人ブース向け',
              )}
            </h3>
            <p>
              {lang === 'zh' &&
                '锁定全屏运行，退出需要密码；访客无操作后自动清除存档与进度并复位，也可在多部作品之间自动轮播。'}
              {lang === 'en' &&
                'Lock the app in fullscreen and require a password to exit. After inactivity, automatically clear saves and progress, reset the session, or rotate through multiple works.'}
              {lang === 'ja' &&
                '全画面にロックして実行し、終了にはパスワードが必要です。無操作時はセーブと進行状況を消去して自動リセットし、複数の作品を順番に巡回することもできます。'}
            </p>
          </div>
        </div>

        <div className="ppl-links">
          <a
            href="https://github.com/NarraLeaf/NarraLeaf-Player/releases/latest"
            target="_blank"
            rel="noreferrer"
          >
            {t('下载 Player 正式版', 'Download Player', 'Player 正式版をダウンロード')}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={localizedPath('/docs/player/package-format', lang)}>
            {t('.nlgame 格式规格', '.nlgame format spec', '.nlgame 形式仕様')}
            <ArrowRight aria-hidden="true" />
          </a>
          <a href={localizedPath('/docs/player/booth-mode', lang)}>
            {t('展台指南', 'Booth guide', '展示モードガイド')}
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
