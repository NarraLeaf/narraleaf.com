'use client';

import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { useImagePreview } from '../_home/media';
import './team.css';

const copy = {
  zh: {
    eyebrow: '03 / NARRALEAF TEAM',
    title: 'NarraLeaf Team',
    meta: 'MIT · 自托管服务器',
    statement:
      '没有官方云端托管，也不绑定第三方账号。在自有内网或容器运行一台团队服务器，把剧本、美术与审校流程握在自己手里。',
    docs: '部署文档',
    docker: '查看 Docker 镜像',
    enlarge: '放大查看',
    stages: {
      thread: {
        title: '逐行批注与审校',
        detail: '在台词旁批注、回复并标记解决',
        alt: 'NarraLeaf Team 浅色控制台中的逐行批注、回复与解决状态',
        preview: 'NarraLeaf Team · 逐行批注与审校',
      },
      reviews: {
        title: '修订评审与恢复',
        detail: '查看修订、评审意见并恢复为新版本',
        alt: 'NarraLeaf Team 浅色控制台中的修订评审列表与待处理意见',
        preview: 'NarraLeaf Team · 修订评审与恢复',
      },
      members: {
        title: '角色与分区授权',
        detail: '分配成员角色与可编辑的功能分区',
        alt: 'NarraLeaf Team 浅色控制台中的成员、角色与分区权限设置',
        preview: 'NarraLeaf Team · 角色与分区授权',
      },
      deploy: {
        title: '30 秒私有部署',
        detail: 'Docker 与 Node.js 24 一键部署',
      },
    },
    command: {
      label: 'DEPLOY / TERMINAL',
      mode: '选择部署方式',
      copy: '复制命令',
      copied: '已复制',
      error: '请手动复制',
      hint: '将 team.example.com 换成实际主机名。控制台使用 54080，项目数据使用 41337（TCP 与 UDP）。数据保存在',
      image: '查看 Docker 镜像',
      ops: [
        ['令牌吊销', '停用账号或撤销令牌，下一个请求即生效。'],
        ['审计日志', '记录账号、权限与项目操作，方便回溯。'],
        ['备份机制', '项目数据存放于持久卷，可按需备份恢复。'],
      ],
    },
  },
  en: {
    eyebrow: '03 / NARRALEAF TEAM',
    title: 'NarraLeaf Team',
    meta: 'MIT · SELF-HOSTED SERVER',
    statement:
      'No hosted cloud service and no third-party account lock-in. Run a team server on your own network or in a container, and keep story, art and review workflows in your hands.',
    docs: 'Deployment guide',
    docker: 'View Docker image',
    enlarge: 'Enlarge',
    stages: {
      thread: {
        title: 'Line comments & review',
        detail: 'Annotate dialogue, reply and resolve in context',
        alt: 'NarraLeaf Team light console showing line comments, replies and resolved threads',
        preview: 'NarraLeaf Team · Line comments and review',
      },
      reviews: {
        title: 'Revision review & restore',
        detail: 'Review changes and pending feedback, then restore as a new revision',
        alt: 'NarraLeaf Team light console showing the revision review list and pending feedback',
        preview: 'NarraLeaf Team · Revision review and restore',
      },
      members: {
        title: 'Roles & scoped access',
        detail: 'Assign member roles and editable project areas',
        alt: 'NarraLeaf Team light console showing members, roles and scoped permissions',
        preview: 'NarraLeaf Team · Roles and scoped access',
      },
      deploy: {
        title: 'Private deployment in 30 seconds',
        detail: 'One-command deploy with Docker or Node.js 24',
      },
    },
    command: {
      label: 'DEPLOY / TERMINAL',
      mode: 'Choose deployment method',
      copy: 'Copy command',
      copied: 'Copied',
      error: 'Copy manually',
      hint: 'Replace team.example.com with your hostname. Allow 54080 for the console and 41337 (TCP and UDP) for project data. Data persists in',
      image: 'View Docker image',
      ops: [
        ['Token revocation', 'Disable an account or revoke a token for the next request.'],
        ['Audit log', 'Record account, permission and project activity for review.'],
        ['Backups', 'Keep project data on a persistent volume for backup and restore.'],
      ],
    },
  },
  ja: {
    eyebrow: '03 / NARRALEAF TEAM',
    title: 'NarraLeaf Team',
    meta: 'MIT · セルフホストサーバー',
    statement:
      '公式のクラウドホスティングや外部アカウントへの依存はありません。社内ネットワークやコンテナでチームサーバーを運用し、物語、素材、レビューの流れを自分たちで管理できます。',
    docs: '導入ガイド',
    docker: 'Docker イメージを見る',
    enlarge: '拡大表示',
    stages: {
      thread: {
        title: '行コメントとレビュー',
        detail: '台詞の横でコメントし、返信して解決済みに',
        alt: 'NarraLeaf Team の明るいコンソールに表示された行コメント、返信、解決済みの状態',
        preview: 'NarraLeaf Team · 行コメントとレビュー',
      },
      reviews: {
        title: '改訂レビューと復元',
        detail: '変更と未対応の指摘を確認し、新しい版として復元',
        alt: 'NarraLeaf Team の明るいコンソールに表示された改訂レビュー一覧と未対応の指摘',
        preview: 'NarraLeaf Team · 改訂レビューと復元',
      },
      members: {
        title: '役割と領域別権限',
        detail: 'メンバーの役割と編集可能な領域を設定',
        alt: 'NarraLeaf Team の明るいコンソールに表示されたメンバー、役割、領域別権限',
        preview: 'NarraLeaf Team · 役割と領域別権限',
      },
      deploy: {
        title: '30 秒でプライベート導入',
        detail: 'Docker または Node.js 24 でワンコマンド導入',
      },
    },
    command: {
      label: 'DEPLOY / TERMINAL',
      mode: '導入方法を選択',
      copy: 'コマンドをコピー',
      copied: 'コピー済み',
      error: '手動でコピー',
      hint: 'team.example.com を実際のホスト名に変更します。コンソールは 54080、データ通信用に 41337（TCP と UDP）を開放します。保存先',
      image: 'Docker イメージを見る',
      ops: [
        ['トークン失効', 'アカウント停止やトークン失効は次のリクエストから反映されます。'],
        ['監査ログ', 'アカウント、権限、プロジェクト操作を記録して確認できます。'],
        ['バックアップ', 'プロジェクトデータは永続ボリュームに保存し、必要に応じて復元できます。'],
      ],
    },
  },
};

const stages = [
  { id: 'thread', index: '01', file: 'console-story-thread' },
  { id: 'reviews', index: '02', file: 'console-reviews' },
  { id: 'members', index: '03', file: 'console-members' },
  { id: 'deploy', index: '04' },
] as const;

type Language = keyof typeof copy;
type StageId = (typeof stages)[number]['id'];

function Commands({ lang, version }: { lang: Language; version: string | null }) {
  const t = copy[lang].command;
  const [docker, setDocker] = useState(true);
  const [status, setStatus] = useState<'copy' | 'copied' | 'error'>('copy');
  // Release tags carry a `v`, image tags do not.
  const image = `ghcr.io/narraleaf/team:${version?.replace(/^v/, '') ?? 'latest'}`;
  const command = docker
    ? `docker pull ${image} &&
docker run -d --name nlteam \\
  -e NLTEAM_HOSTNAME=team.example.com \\
  --add-host team.example.com:127.0.0.1 \\
  -p 54080:54080 -p 41337:41337/tcp \\
  -p 41337:41337/udp \\
  -v team:/var/lib/nlteam \\
  ${image}`
    : `git clone ${version ? `--branch ${version} ` : ''}--depth 1 \\
  https://github.com/NarraLeaf/NarraLeaf-Team.git &&
cd NarraLeaf-Team &&
npm ci && npm run build &&
node dist/nlteam.js up --root "$HOME/nlteam" \\
  --hostname team.example.com`;

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="ptm-commands">
      <div className="ptm-terminal-bar">
        <span className="ptm-terminal-label">{t.label}</span>
        <div className="ptm-modes" role="group" aria-label={t.mode}>
          {['Docker', 'Node.js 24'].map((mode, i) => (
            <button
              key={mode}
              type="button"
              aria-pressed={docker === (i === 0)}
              onClick={() => {
                setDocker(i === 0);
                setStatus('copy');
              }}
            >
              {mode}
            </button>
          ))}
        </div>
        <button type="button" className="ptm-copy" onClick={copyCommand}>
          {t[status]}
        </button>
        <span className="sr-only" role="status">
          {status === 'copied' ? t.copied : status === 'error' ? t.error : ''}
        </span>
      </div>
      <pre tabIndex={0}>
        <code>{command}</code>
      </pre>
      <div className="ptm-terminal-meta">
        <p>
          {t.hint} <code>{docker ? 'team → /var/lib/nlteam' : '$HOME/nlteam'}</code>
        </p>
        <a
          href="https://github.com/NarraLeaf/NarraLeaf-Team/pkgs/container/team"
          target="_blank"
          rel="noreferrer"
        >
          {t.image}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <ul className="ptm-ops">
        {t.ops.map(([title, description]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Team({ lang, version }: { lang: Locale; version: string | null }) {
  const language: Language = lang;
  const t = copy[language];
  const docs = localizedPath('/docs/team', language);
  const imageLocale = language === 'zh' ? 'zh' : 'en';
  const previewImage = useImagePreview();
  const [stage, setStage] = useState<StageId>('thread');
  const current = stages.find((item) => item.id === stage)!;
  const currentCopy = t.stages[stage];
  const currentImage =
    'file' in current
      ? `/static/img/docs/team/${imageLocale}/${current.file}.webp`
      : null;
  const currentImageCopy = 'preview' in currentCopy ? currentCopy : null;

  return (
    <section id="team" className="ptm-band" aria-labelledby="team-title">
      <div className="ptm-shell">
        <header className="ptm-head">
          <div className="ptm-heading">
            <p className="ptm-eyebrow">{t.eyebrow}</p>
            <h2 id="team-title">{t.title}</h2>
            <p className="ptm-meta">{version ? `${version} · ${t.meta}` : t.meta}</p>
            {language === 'ja' && (
              <p className="ptm-locale-note">スクリーンショットは English 版の画面です。</p>
            )}
          </div>
          <div className="ptm-statement">
            <p>{t.statement}</p>
            <div className="ptm-actions">
              <Link href={docs + '/deploy'}>
                {t.docs}
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/NarraLeaf/NarraLeaf-Team/pkgs/container/team"
                target="_blank"
                rel="noreferrer"
              >
                {t.docker}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <p className="sr-only" role="status">
          {currentCopy.title}
          {language === 'en' ? ': ' : '：'}
          {currentCopy.detail}
        </p>

        <div className="ptm-stage-wrap">
          <div id="team-stage" className="ptm-stage">
            {currentImage && currentImageCopy ? (
              <button
                key={stage}
                type="button"
                className="ptm-shot"
                aria-label={`${t.enlarge}${language === 'en' ? ': ' : '：'}${currentImageCopy.preview}`}
                aria-describedby="team-shot-desc"
                onClick={() => previewImage(currentImage, currentImageCopy.preview, currentImageCopy.alt)}
              >
                <Image
                  src={currentImage}
                  alt={currentImageCopy.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1200px) calc(100vw - 48px), 1152px"
                />
                <span className="ptm-zoom" aria-hidden="true">
                  <Maximize2 />
                </span>
                <span id="team-shot-desc" className="sr-only">
                  {currentImageCopy.alt}
                </span>
              </button>
            ) : (
              <Commands key={stage} lang={language} version={version} />
            )}
          </div>

          <div
            className="ptm-controls"
            role="group"
            aria-label={language === 'zh' ? '切换 Team 功能画面' : language === 'ja' ? 'Team の機能画面を切り替える' : 'Switch Team view'}
          >
            {stages.map(({ id, index }) => (
              <button
                key={id}
                type="button"
                className="ptm-control"
                aria-pressed={stage === id}
                aria-controls="team-stage"
                onClick={() => setStage(id)}
              >
                <span className="ptm-control-index">{index}</span>
                <strong className="ptm-control-title">{t.stages[id].title}</strong>
                <span className="ptm-control-detail">{t.stages[id].detail}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
