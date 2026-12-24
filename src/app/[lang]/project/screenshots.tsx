'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { useImagePreview, useReducedMotion } from '../_home/media';

const slides = {
  team: [
    [
      'console-story-thread',
      '逐行批注',
      'Line comments',
      '行コメント',
      '在台词旁展开批注，结合上下文回复讨论，处理完后标记为已解决。',
      'Open a thread beside a line of dialogue, reply in context and mark it resolved.',
      '台詞の横でコメントを開き、前後の流れを確認しながら返信し、解決済みにできます。',
    ],
    [
      'console-overview',
      '项目概览',
      'Project overview',
      'プロジェクト概要',
      '查看项目最近的改动和里程碑，确认 Studio 是否已同步到最新版本。',
      'Check recent changes and milestones, then see whether Studio is up to date.',
      '最近の変更やマイルストーンを確認し、Studio の同期状況も把握できます。',
    ],
    [
      'console-members',
      '成员与权限',
      'Members and permissions',
      'メンバーと権限',
      '为每位成员分配角色，分别指定谁可以修改剧情、素材和界面。',
      'Assign roles and choose who can edit the story, assets and interface.',
      'メンバーごとに役割を割り当て、シナリオや素材、画面の編集権限を設定できます。',
    ],
    [
      'console-reviews',
      '项目评审',
      'Project reviews',
      'レビュー',
      '查看哪些评审还在等待处理，打开需要修改的条目，逐条核对审阅意见。',
      'Find pending reviews and read the feedback on changes that need another pass.',
      'レビュー待ちの項目を確認し、修正依頼が届いた項目では指摘の内容を読めます。',
    ],
    [
      'console-mytodos',
      '我的待办',
      'My tasks',
      '自分のタスク',
      '按进度查看待办、进行中和已完成的任务，从卡片上核对负责人和截止日期。',
      'Track tasks from start to finish. Each card shows the assignee and due date.',
      '未着手、進行中、完了の列に並んだカードで、担当者と期限を確認できます。',
    ],
    [
      'console-mobile',
      '手机端登录',
      'Mobile sign-in',
      'スマートフォンでのログイン',
      '在手机浏览器中打开团队服务器，用与 Studio 相同的账号登录控制台。',
      'Open the console in your mobile browser and sign in with the same account you use in Studio.',
      'スマートフォンのブラウザから、Studio と同じアカウントでコンソールにログインできます。',
    ],
  ],
  player: [
    [
      'library-overview',
      '游戏库',
      'Game library',
      'ライブラリ',
      '按分组浏览已安装的游戏，或从侧栏的最近游玩记录中找到上次的作品。',
      'Browse installed games by group or find recently played titles in the sidebar.',
      '作品をグループ別に探せます。最近遊んだ作品はサイドバーから直接開けます。',
    ],
    [
      'booth-mode',
      '展台轮播设置',
      'Booth rotation settings',
      'ブースのローテーション設定',
      '选好轮播的作品，设置退出密码，再指定无人操作多久后自动重置。',
      'Choose games to rotate, set an exit password and decide when an idle session resets.',
      '展示する作品を選び、終了用のパスワードと、無操作時にリセットするまでの時間を設定します。',
    ],
    [
      'save-manager',
      '存档管理',
      'Save manager',
      'セーブ管理',
      '对照截图、游玩时长和最后一句台词，从手动与自动存档中找到想回到的场景。',
      'Use screenshots, play time and the last line of dialogue to find the save you want.',
      '画面写真やプレイ時間、最後の台詞を手がかりに、戻りたい場面のセーブデータを探せます。',
    ],
  ],
};

export function Screenshots({ product, lang }: { product: keyof typeof slides; lang: Locale }) {
  const images = slides[product];
  const t = (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
  const preview = useImagePreview();
  const reduced = useReducedMotion();
  const gallery = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState<boolean>();
  const autoplay = playing ?? reduced === false;
  const [file, zh, en, ja, zhText, enText, jaText] = images[index];
  const label = t(zh, en, ja);
  const name = product === 'team' ? 'Team' : 'Player';
  const imageUrl = (id: string) =>
    `/static/img/docs/${product}/${lang === 'zh' ? 'zh' : 'en'}/${id}.webp`;
  const src = imageUrl(file);
  const first = Math.max(0, Math.min(index - 2, images.length - 5));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(gallery.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !autoplay) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [visible, autoplay, images.length]);

  function move(delta: number) {
    setPlaying(false);
    setIndex((i) => (i + delta + images.length) % images.length);
  }

  return (
    <figure
      className="hub-gallery"
      ref={gallery}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
    >
      <figcaption>
        <div className="hub-gallery-heading">
          <h3>{t(name + ' 实机截图', name + ' screenshots', name + ' の画面')}</h3>
          <button
            aria-label={
              autoplay
                ? t('暂停轮播', 'Pause slideshow', '一時停止')
                : t('播放轮播', 'Play slideshow', '再生')
            }
            onClick={() => setPlaying(!autoplay)}
          >
            {autoplay ? <Pause /> : <Play />}
          </button>
        </div>
        <div className="hub-pager">
          <button
            aria-label={t('上一张', 'Previous screenshot', '前の画像')}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <div aria-live={autoplay ? 'off' : 'polite'}>
            <small>
              {index + 1} / {images.length}
            </small>
            <strong>{label}</strong>
          </div>
          <button aria-label={t('下一张', 'Next screenshot', '次の画像')} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
        <p>{t(zhText, enText, jaText)}</p>
        <div className="hub-thumbs">
          {images.slice(first, first + 5).map(([id, cn, english, japanese], i) => (
            <button
              key={id}
              aria-label={t(cn, english, japanese)}
              aria-pressed={id === file}
              onClick={() => move(first + i - index)}
            >
              <Image unoptimized fill src={imageUrl(id)} alt="" />
            </button>
          ))}
        </div>
      </figcaption>
      <button
        className="hub-shot"
        onClick={() => {
          setPlaying(false);
          preview(src, label);
        }}
        aria-label={t('放大截图', 'Enlarge screenshot', '画像を拡大') + ' · ' + label}
      >
        <Image unoptimized fill src={src} alt={label} />
        <Expand />
      </button>
    </figure>
  );
}
