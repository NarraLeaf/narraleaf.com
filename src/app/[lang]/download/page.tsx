import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, ExternalLink, ShieldAlert } from 'lucide-react';
import { docsRoute } from '@/lib/shared';
import { isLocale, type Locale, localizedPath } from '@/lib/i18n';
import {
  DEFAULT_DOWNLOAD_SOURCE,
  STUDIO_RELEASES_PAGE,
  getStudioRelease,
} from '@/lib/studio-release';
import { jsonLdScript, landingMetadata } from '@/lib/seo';
import { studioApplicationJsonLd } from '@/lib/structured-data';
import { DownloadPanel, type DownloadPanelCopy } from './download-panel';
import { DownloadPosterWall } from './download-poster-wall';
import { LandingLayout } from '../_home/landing-layout';
import '../_home/home.css';
import './download.css';

type RequirementRow = {
  platform: string;
  version: string;
  architecture: string;
};

type DownloadPageCopy = {
  title: string;
  description: string;
  panel: DownloadPanelCopy;
  requirements: {
    title: string;
    columns: [string, string, string];
    rows: RequirementRow[];
  };
  firstLaunch: {
    title: string;
    body: string;
  };
  links: {
    installGuide: string;
    gettingStarted: string;
    allReleases: string;
  };
};

const copyByLocale = {
  en: {
    title: 'Start creating now.',
    description:
      'Download NarraLeaf Studio and start building your visual novel.',
    panel: {
      detecting: 'Detecting your system…',
      pickPlatform: 'Choose a platform',
      downloadFor: 'Download for {platform}',
      unavailable: 'No build for this platform in the current release',
      mobile: {
        notice: 'Studio runs on Windows, macOS, and Linux. Open this page on a computer to download it.',
        copyLink: 'Copy the link to this page',
        copied: 'Link copied',
      },
      allReleases: 'All releases',
      dialog: {
        title: 'Thanks for downloading NarraLeaf Studio!',
        prompt: 'Download didn’t start?',
        retry: 'Click here to download',
        confirm: 'OK',
      },
      source: {
        label: 'Download source',
        options: {
          github: 'GitHub',
          mirror: 'GitCode mirror',
        },
      },
    },
    requirements: {
      title: 'Requirements',
      columns: ['Platform', 'Minimum version', 'Architecture'],
      rows: [
        { platform: 'Windows', version: 'Windows 10', architecture: 'x64' },
        { platform: 'macOS', version: 'macOS 11', architecture: 'Apple Silicon' },
        { platform: 'Linux (AppImage)', version: 'Not specified', architecture: 'x86_64' },
      ],
    },
    firstLaunch: {
      title: 'First launch',
      body: 'The Windows build is unsigned. Select More info → Run anyway. The macOS build is signed with the project’s own certificate. If macOS blocks it, select Open Anyway under System Settings → Privacy & Security. On Linux, make the AppImage executable before opening it.',
    },
    links: {
      installGuide: 'Installation guide',
      gettingStarted: 'Start a project',
      allReleases: 'All releases on GitHub',
    },
  },
  zh: {
    title: '创作从现在开始',
    description:
      '下载 NarraLeaf Studio，开始制作你的视觉小说',
    panel: {
      detecting: '正在检测你的系统…',
      pickPlatform: '选择平台',
      downloadFor: '下载 {platform} 版',
      unavailable: '当前版本没有该平台的构建',
      mobile: {
        notice: 'Studio 支持 Windows、macOS 和 Linux，请在电脑上打开本页下载。',
        copyLink: '复制本页链接',
        copied: '链接已复制',
      },
      allReleases: '全部版本',
      dialog: {
        title: '感谢下载 NarraLeaf Studio！',
        prompt: '下载还没有开始？',
        retry: '点击这里下载',
        confirm: '确认',
      },
      source: {
        label: '下载源',
        options: {
          github: 'GitHub',
          mirror: 'GitCode 镜像',
        },
      },
    },
    requirements: {
      title: '系统要求',
      columns: ['平台', '最低版本', '架构'],
      rows: [
        { platform: 'Windows', version: 'Windows 10', architecture: 'x64' },
        { platform: 'macOS', version: 'macOS 11', architecture: 'Apple Silicon' },
        { platform: 'Linux (AppImage)', version: '未公布', architecture: 'x86_64' },
      ],
    },
    firstLaunch: {
      title: '首次启动',
      body: 'Windows 版未经代码签名，请选择「更多信息 → 仍要运行」。macOS 版使用项目自有证书签名，若仍被拦截，请在「系统设置 → 隐私与安全性」中选择「仍要打开」。在 Linux 上，请先授予 AppImage 文件执行权限。',
    },
    links: {
      installGuide: '安装指南',
      gettingStarted: '开始一个项目',
      allReleases: '在 GitHub 查看全部版本',
    },
  },
  ja: {
    title: '今日から作りはじめる',
    description:
      'NarraLeaf Studio をダウンロードして、ビジュアルノベルの制作を始めてください。',
    panel: {
      detecting: 'お使いの環境を確認しています…',
      pickPlatform: 'プラットフォームを選択',
      downloadFor: '{platform} 版をダウンロード',
      unavailable: '現在のリリースにこのプラットフォームのビルドはありません',
      mobile: {
        notice: 'Studio は Windows、macOS、Linux で動作します。パソコンでこのページを開いてダウンロードしてください。',
        copyLink: 'リンクをコピー',
        copied: 'リンクをコピーしました',
      },
      allReleases: 'すべてのリリース',
      dialog: {
        title: 'NarraLeaf Studio をダウンロードいただきありがとうございます！',
        prompt: 'ダウンロードが始まらない場合は、',
        retry: 'こちらをクリックしてください',
        confirm: '確認',
      },
      source: {
        label: 'ダウンロード元',
        options: {
          github: 'GitHub',
          mirror: 'GitCode ミラー',
        },
      },
    },
    requirements: {
      title: '動作環境',
      columns: ['プラットフォーム', '最小バージョン', 'アーキテクチャ'],
      rows: [
        { platform: 'Windows', version: 'Windows 10', architecture: 'x64' },
        { platform: 'macOS', version: 'macOS 11', architecture: 'Apple Silicon' },
        { platform: 'Linux (AppImage)', version: '未公表', architecture: 'x86_64' },
      ],
    },
    firstLaunch: {
      title: '初回起動',
      body: 'Windows 版はコード署名されていないため、「詳細情報 → 実行」を選んでください。macOS 版はプロジェクト独自の証明書で署名されています。起動がブロックされた場合は「システム設定 → プライバシーとセキュリティ」で「このまま開く」を選んでください。Linux では、起動前に AppImage ファイルに実行権限を付与してください。',
    },
    links: {
      installGuide: 'インストールガイド',
      gettingStarted: 'プロジェクトを始める',
      allReleases: 'GitHub ですべてのリリースを見る',
    },
  },
} satisfies Record<Locale, DownloadPageCopy>;

/**
 * The title and summary a search result carries are written for the search
 * result, not lifted from the page's own headline: `Start creating now.` says
 * nothing about what is being downloaded, for which platform, or by whom.
 * See `landing-seo`.
 */
export async function generateMetadata(props: PageProps<'/[lang]/download'>): Promise<Metadata> {
  const { lang } = await props.params;
  return landingMetadata('download', isLocale(lang) ? (lang as Locale) : 'en');
}

export default async function DownloadPage(props: PageProps<'/[lang]/download'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const copy = copyByLocale[locale];
  const release = await getStudioRelease();
  const docsUrl = (path: string) => localizedPath(`${docsRoute}${path}`, locale);

  return (
    <LandingLayout lang={locale}>
      {/*
        The software listing belongs on the page that offers the download: it
        names the platforms, the price and the version a visitor would get, and
        those are the fields a result for "download visual novel editor" is
        built from.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(studioApplicationJsonLd(locale, release.version))}
      />
      <main className="download-page dark" lang={locale}>
        {/*
          The content keeps the page's usual centred column; the wall is taken
          out of the flow and pinned to the right edge of the viewport, so it
          covers that whole side rather than stopping where the layout's max
          width does.
        */}
        <div className="download-column">
          <div className="download-content">
            <header className="download-head">
              <h1>{copy.title}</h1>
              <p>{copy.description}</p>
            </header>

            <DownloadPanel
              release={release}
              copy={copy.panel}
              showQQ={locale === 'zh'}
              defaultSource={locale === 'zh' ? 'mirror' : DEFAULT_DOWNLOAD_SOURCE}
            />

            <section className="download-requirements">
              <h2>{copy.requirements.title}</h2>
              <div>
                <table>
                  <thead>
                    <tr>
                      {copy.requirements.columns.map((column) => (
                        <th key={column} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {copy.requirements.rows.map((row) => (
                      <tr key={row.platform}>
                        <th scope="row">{row.platform}</th>
                        <td>{row.version}</td>
                        <td>{row.architecture}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="download-note" data-tone="warning">
              <ShieldAlert aria-hidden />
              <div>
                <h2>{copy.firstLaunch.title}</h2>
                <p>{copy.firstLaunch.body}</p>
                <Link className="text-link" href={docsUrl('/studio/installation')}>
                  {copy.links.installGuide}
                  <ArrowRight />
                </Link>
              </div>
            </section>

            <div className="download-links">
              <Link href={docsUrl('/studio/getting-started')}>
                <BookOpen />
                {copy.links.gettingStarted}
              </Link>
              <a href={STUDIO_RELEASES_PAGE} target="_blank" rel="noreferrer">
                <ExternalLink />
                {copy.links.allReleases}
              </a>
            </div>
          </div>
        </div>

        {/*
          In flow under the content on a phone, where there is no "right side" to
          fill; from `lg` up it leaves the flow and takes the full height of the
          page against the viewport's right edge.
        */}
        <DownloadPosterWall className="h-[22rem] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]" />
      </main>
    </LandingLayout>
  );
}
