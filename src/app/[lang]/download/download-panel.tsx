'use client';

import Image from 'next/image';
import { useRef, useState, useSyncExternalStore } from 'react';
import { Check, ChevronDown, Copy, Download, ExternalLink, Loader2, SquareTerminal } from 'lucide-react';
import type { ReactNode } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { AppleLogo, WindowsLogo } from '@/components/brand-icons';
import {
  STUDIO_RELEASES_PAGE,
  type DownloadSourceId,
  type StudioDownload,
  type StudioPlatformId,
  type StudioReleaseInfo,
  downloadHref,
} from '@/lib/studio-release';

export type DownloadPanelCopy = {
  detecting: string;
  pickPlatform: string;
  /** `{platform}` is replaced with the platform name. */
  downloadFor: string;
  unavailable: string;
  /** Shown instead of a download to a phone or a tablet, which cannot run Studio. */
  mobile: {
    notice: string;
    copyLink: string;
    copied: string;
  };
  allReleases: string;
  dialog: { title: string; prompt: string; retry: string; confirm: string };
  source: {
    label: string;
    /** The name of each source; the button itself says what it does. */
    options: Record<DownloadSourceId, string>;
  };
};

const SOURCE_ORDER = ['github', 'mirror'] as const satisfies readonly DownloadSourceId[];

/**
 * Guess which build the visitor came for.
 *
 * Only ever a guess: a browser will not say which CPU a Mac has, and Chrome
 * reports "Intel Mac OS X" on Apple Silicon too. So the guess picks the platform
 * and never the architecture — which is enough, because macOS is published for
 * Apple Silicon only — and every other build stays one click away in the
 * dropdown, so a wrong guess costs the visitor a click, not a download.
 *
 * Phones and tablets are told apart first. An iPhone names itself "like Mac OS
 * X" and would otherwise be handed a disk image it cannot open. An iPad asking
 * for the desktop site claims to be a Mac outright, and only its touch points
 * give it away: no Mac has any.
 */
function detectPlatform(): StudioPlatformId | 'mobile' | null {
  if (typeof navigator === 'undefined') return null;

  const client = navigator as Navigator & { userAgentData?: { platform?: string } };
  const haystack = `${client.userAgentData?.platform ?? ''} ${navigator.platform ?? ''} ${navigator.userAgent ?? ''}`;

  if (/android|iphone|ipad|ipod/i.test(haystack)) return 'mobile';
  // macOS first: "Darwin" would otherwise be claimed by the Windows test.
  if (/mac/i.test(haystack)) return navigator.maxTouchPoints > 1 ? 'mobile' : 'mac-arm64';
  if (/win/i.test(haystack)) return 'windows';
  if (/linux/i.test(haystack) && !/cros|arm|aarch64|i[3-6]86/i.test(haystack)) return 'linux-x64';

  return null;
}

function subscribeToNothing(): () => void {
  return () => {};
}

function getServerSnapshot(): undefined {
  return undefined;
}

function PlatformIcon({ id, className }: { id: StudioPlatformId; className?: string }) {
  if (id === 'linux-x64') return <SquareTerminal aria-hidden className={className} />;
  return id === 'windows' ? (
    <WindowsLogo className={className} />
  ) : (
    <AppleLogo className={className} />
  );
}

/**
 * The left half of the split control: the action itself.
 *
 * Left-aligned rather than centred, because the label changes length with the
 * platform and the version — a centred label would shift sideways under the
 * visitor as the guess resolves, while the dropdown beside it stays put.
 */
function PrimaryAction({
  href,
  onDownload,
  icon,
  label,
  detail,
  disabled,
}: {
  href?: string;
  onDownload?: (href: string) => void;
  icon: ReactNode;
  label: string;
  detail?: string;
  disabled?: boolean;
}) {
  const content = (
    <>
      {icon}
      <span>
        <span>{label}</span>
        {detail ? <small>{detail}</small> : null}
      </span>
    </>
  );

  if (disabled || !href) {
    return (
      <div className="download-action" aria-disabled>
        {content}
      </div>
    );
  }

  return (
    <a href={href} className="download-action" onClick={() => onDownload?.(href)}>
      {content}
    </a>
  );
}

/**
 * The action on a phone or a tablet: take the page's address to a computer.
 *
 * Without a clipboard the button shows the address itself, so there is still
 * something to carry over.
 */
function CopyLinkAction({ copy }: { copy: DownloadPanelCopy['mobile'] }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setState('copied');
    } catch {
      setState('failed');
    }
  }

  return (
    <button type="button" className="download-action" onClick={copyLink}>
      {state === 'copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span>
        <span aria-live="polite">{state === 'copied' ? copy.copied : copy.copyLink}</span>
        {state === 'failed' ? <small>{window.location.href}</small> : null}
      </span>
    </button>
  );
}

/**
 * Pick where the bytes come from.
 *
 * A segmented control rather than a dropdown: there are two options, both matter
 * to whoever is looking for them, and the one in use has to stay readable while
 * the download runs.
 */
function SourceSelector({
  value,
  onChange,
  copy,
}: {
  value: DownloadSourceId;
  onChange: (source: DownloadSourceId) => void;
  copy: DownloadPanelCopy;
}) {
  return (
    <div className="download-source">
      <p>{copy.source.label}</p>
      <div role="radiogroup" aria-label={copy.source.label}>
        {SOURCE_ORDER.map((id) => {
          const selected = id === value;

          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(id)}
            >
              {copy.source.options[id]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DownloadPanel({
  release,
  copy,
  defaultSource,
  showQQ,
}: {
  release: StudioReleaseInfo;
  copy: DownloadPanelCopy;
  /** Chosen by page language: a Chinese reader is offered the mirror first. */
  defaultSource: DownloadSourceId;
  showQQ: boolean;
}) {
  const [source, setSource] = useState<DownloadSourceId>(defaultSource);

  const dialog = useRef<HTMLDialogElement>(null);
  const [retryUrl, setRetryUrl] = useState<string>();
  const [platformsOpen, setPlatformsOpen] = useState(false);

  function onDownload(href: string) {
    setPlatformsOpen(false);
    setRetryUrl(href);
    dialog.current?.showModal();
  }

  // The user agent is an external value React cannot render on the server, so it
  // is read through a store rather than an effect: the server snapshot is
  // `undefined` ("the guess has not run yet") and the client snapshot replaces
  // it once hydrated. `undefined` is deliberately distinct from `null` ("ran,
  // matched nothing") — the two render different things, and starting at `null`
  // would flash the unknown-platform layout at everyone for a frame.
  //
  // The subscribe callback is a no-op: nothing about the visitor's platform
  // changes while the page is open.
  const detected = useSyncExternalStore<StudioPlatformId | 'mobile' | null | undefined>(
    subscribeToNothing,
    detectPlatform,
    getServerSnapshot,
  );

  const primary =
    detected == null ? null : (release.downloads.find((row) => row.id === detected) ?? null);

  return (
    // No card around any of this: the button carries its own shape, and a frame
    // behind it only draws a second one.
    <div>
      {detected === 'mobile' ? <p className="download-notice">{copy.mobile.notice}</p> : null}
      {/*
        One control, two targets: the action on the left and the platform list on
        the right. The hairline between them is the dropdown's own left border,
        so the two halves stay visually a single button.
      */}
      <div className="download-split">
        {detected === undefined ? (
          <PrimaryAction
            icon={<Loader2 className="animate-spin" />}
            label={copy.detecting}
            disabled
          />
        ) : detected === 'mobile' ? (
          <CopyLinkAction copy={copy.mobile} />
        ) : primary?.url ? (
          <PrimaryAction
            href={downloadHref(primary, source)}
            onDownload={onDownload}
            icon={<Download />}
            label={copy.downloadFor.replace('{platform}', primary.platform)}
            detail={[release.version, primary.detail, primary.size].filter(Boolean).join(' · ')}
          />
        ) : (
          // Either the guess matched nothing, or it matched a platform this
          // release published no asset for. Both end at the releases page.
          <PrimaryAction
            href={STUDIO_RELEASES_PAGE}
            icon={<Download />}
            label={copy.allReleases}
            detail={primary ? copy.unavailable : copy.pickPlatform}
          />
        )}

        <Popover open={platformsOpen} onOpenChange={setPlatformsOpen}>
          <PopoverTrigger aria-label={copy.pickPlatform} className="download-toggle">
            <ChevronDown aria-hidden />
          </PopoverTrigger>
          {/* Rendered at the end of <body>, outside the page's own palette. */}
          <PopoverContent align="end" className="download-popover dark min-w-[19rem] p-1.5">
            <p className="flex justify-between gap-4 px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground">
              {copy.pickPlatform}
              <span>{release.version}</span>
            </p>
            {release.downloads.map((row) => (
              <PlatformRow key={row.id} row={row} copy={copy} source={source} onDownload={onDownload} />
            ))}
            <div className="my-1.5 border-t border-fd-border" />
            <a
              href={STUDIO_RELEASES_PAGE}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              <ExternalLink className="size-4 shrink-0 text-fd-muted-foreground" />
              {copy.allReleases}
            </a>
          </PopoverContent>
        </Popover>
      </div>

      <SourceSelector value={source} onChange={setSource} copy={copy} />
      <dialog ref={dialog} className="download-dialog" aria-labelledby="download-thanks">
        <div className={showQQ ? 'download-community' : undefined}>
          <div>
            <h2 id="download-thanks">{copy.dialog.title}</h2>
            <p>
              {copy.dialog.prompt} <a href={retryUrl}>{copy.dialog.retry}</a>
            </p>
            {showQQ && (
              <>
                <p>
                  扫描右侧二维码或<a href="https://qm.qq.com/q/nJYlEjXVx6" target="_blank" rel="noreferrer">点击此链接</a>
                  添加QQ交流群，开发者在线看需求和BUG
                </p>
                <p>QQ群号：632485390</p>
              </>
            )}
          </div>
          {showQQ && (
            <div className="download-qr">
              <Image src="/qq-group.svg" fill alt="NarraLeaf QQ交流群二维码" unoptimized />
            </div>
          )}
        </div>
        <form method="dialog">
          <button className="pill" type="submit">{copy.dialog.confirm}</button>
        </form>
      </dialog>
    </div>
  );
}

function PlatformRow({
  row,
  copy,
  source,
  onDownload,
}: {
  row: StudioDownload;
  copy: DownloadPanelCopy;
  source: DownloadSourceId;
  onDownload: (href: string) => void;
}) {
  return (
    <a
      href={row.url ? downloadHref(row, source) : STUDIO_RELEASES_PAGE}
      onClick={row.url ? (event) => onDownload(event.currentTarget.href) : undefined}
      target={row.url ? undefined : '_blank'}
      rel={row.url ? undefined : 'noreferrer'}
      className="flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
    >
      <PlatformIcon id={row.id} className="size-4 shrink-0 text-fd-muted-foreground" />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-sm font-medium">{row.platform}</span>
        <span className="truncate text-xs text-fd-muted-foreground">{row.detail}</span>
      </span>
      <span className="ml-auto shrink-0 pl-2 text-xs text-fd-muted-foreground">
        {row.url ? row.size : copy.allReleases}
      </span>
    </a>
  );
}
