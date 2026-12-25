'use client';

import Image from 'next/image';
import { preload } from 'react-dom';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  Check,
  ChevronRight,
  Globe,
  Maximize2,
  Menu,
  Monitor,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useTheme } from 'fumadocs-ui/provider/base';
import {
  isLocale,
  localizedPath,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  type Locale,
} from '@/lib/i18n';
import type { Copy } from './copy';

const preference = '(prefers-reduced-motion: reduce)';
function subscribe(change: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
}

type Controls = Copy['controls'];
type PreviewMedia =
  | { source: HTMLVideoElement; playing: boolean }
  | { image: string; label: string; description?: string };

const Playback = createContext<{
  lang: Locale;
  controls: Controls;
  paused: boolean;
  interactive: boolean;
  preview: (source: HTMLVideoElement) => void;
  previewImage: (image: string, label: string, description?: string) => void;
  previewing: boolean;
} | null>(null);

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => undefined,
  );
}

function subscribeClient() {
  return () => undefined;
}

function useIsClient() {
  return useSyncExternalStore(subscribeClient, () => true, () => false);
}

export function useImagePreview() {
  return useContext(Playback)!.previewImage;
}

// Only animate content entering from below. Keep restored scroll positions and
// directly linked sections readable right away, including before hydration.
function useScrollReveals(reduced: boolean | undefined) {
  useEffect(() => {
    if (reduced !== false || !('IntersectionObserver' in window)) return;
    const main = document.querySelector('.leaf-home main');
    if (!main) return;
    const targets = main.querySelectorAll<HTMLElement>(
      ':scope > .wrap > :is(h2, p, .text-link), .chapter:not(.beyond) > :is(h2, p), ' +
        '.tools article, .publish article, .masonry article, .final-cta > div > *, .more a, ' +
        '.hub-section-head, .hub-matrix article, .hub-workflows-grid article, ' +
        '.ptm-head, .ptm-controls, .ppl-head, .ppl-details, .ph-heading, .ph-community-grid',
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (!entry.isIntersecting && entry.boundingClientRect.top >= innerHeight) {
          el.dataset.rise = 'waiting';
          continue;
        }
        if (el.dataset.rise === 'waiting') el.dataset.rise = 'visible';
        observer.unobserve(el);
      }
    });
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      targets.forEach((el) => delete el.dataset.rise);
    };
  }, [reduced]);
}

export function Cinema({
  children,
  controls,
  lang,
}: {
  children: ReactNode;
  controls: Controls;
  lang: Locale;
}) {
  const reduced = useReducedMotion();
  useScrollReveals(reduced);
  const connection = typeof navigator !== 'undefined'
    ? (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    : undefined;
  const limitData = connection?.saveData || connection?.effectiveType?.endsWith('2g');
  const [preview, setPreview] = useState<PreviewMedia>();
  return (
    <Playback.Provider
      value={{
        lang,
        controls,
        paused: reduced !== false || !!limitData,
        interactive: reduced !== undefined,
        preview: (source) => setPreview({ source, playing: !source.paused }),
        previewImage: (image, label, description) => setPreview({ image, label, description }),
        previewing: !!preview,
      }}
    >
      {children}
      {preview && (
        <Preview media={preview} controls={controls} close={() => setPreview(undefined)} />
      )}
    </Playback.Provider>
  );
}

function Preview({
  media,
  controls,
  close,
}: {
  media: PreviewMedia;
  controls: Controls;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [zoom, setZoom] = useState(false);
  const label = 'image' in media ? media.label : (media.source.getAttribute('aria-label') ?? '');
  const description = 'image' in media ? media.description : undefined;
  useEffect(() => {
    dialog.current!.showModal();
    if ('image' in media) return;
    const { source, playing } = media;
    const video = player.current!;
    video.currentTime = source.currentTime;
    video.playbackRate = source.playbackRate;
    if (playing) void video.play().catch(() => {});
    return () => {
      if (video.readyState) source.currentTime = video.currentTime;
    };
  }, [media]);
  return (
    <dialog
      ref={dialog}
      className="preview"
      onClose={close}
      aria-label={label}
      aria-describedby={description ? 'preview-description' : undefined}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div>
        {description && (
          <p id="preview-description" className="sr-only">
            {description}
          </p>
        )}
        <div className="preview-bar">
          <strong>{label}</strong>
          <button
            aria-label={zoom ? controls.fit : controls.expand}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button aria-label={controls.close} onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div
          className="preview-view"
          data-zoom={zoom}
          role="region"
          aria-label={label}
          tabIndex={zoom ? 0 : undefined}
        >
          {'image' in media ? (
            <Image unoptimized src={media.image} width={2748} height={1852} alt={description ?? label} />
          ) : (
            <video
              ref={player}
              muted
              playsInline
              controls
              loop
              poster={media.source.poster}
              aria-label={label}
            >
              {Array.from(media.source.querySelectorAll('source'), (s) => (
                <source key={s.src} src={s.src} type={s.type} />
              ))}
            </video>
          )}
        </div>
      </div>
    </dialog>
  );
}

function useHeaderMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = ref.current!;
    function outside(e: Event) {
      if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
    }
    function escape(e: KeyboardEvent) {
      if (menu.open && e.key === 'Escape') {
        menu.open = false;
        menu.querySelector('summary')?.focus({ preventScroll: true });
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  return ref;
}

const languages = [
  ['zh', '中文'],
  ['en', 'English'],
  ['ja', '日本語'],
] as const;

function stripLocale(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return `/${segments.join('/')}`;
}

function navigateToLocale(value: Locale, path: string) {
  document.cookie = `${LOCALE_COOKIE}=${value};path=/;max-age=${LOCALE_COOKIE_MAX_AGE};samesite=lax`;
  const section = Array.from(
    document.querySelectorAll('.leaf-home main :is(section[id], [data-chapter])'),
  )
    .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4)
    .at(-1);
  const hash = section && section.id !== 'studio' ? '#' + section.id : '';
  window.location.assign(localizedPath(path, value) + hash);
}

function menuKeyDown(event: ReactKeyboardEvent<HTMLDetailsElement>) {
  const menu = event.currentTarget;
  const options = Array.from(menu.querySelectorAll('button'));
  const index = options.indexOf(document.activeElement as HTMLButtonElement);
  let target;
  switch (event.key) {
    case 'ArrowDown':
      target = (index + 1) % options.length;
      break;
    case 'ArrowUp':
      target = index <= 0 ? options.length - 1 : index - 1;
      break;
    case 'Home':
    case 'End':
      if (!menu.open) return;
      target = event.key === 'Home' ? 0 : options.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  menu.open = true;
  options[target].focus();
}

function subscribeScroll(change: () => void) {
  window.addEventListener('scroll', change, { passive: true });
  return () => window.removeEventListener('scroll', change);
}

export function HeroHeader({ children }: { children: ReactNode }) {
  const atTop = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY <= 0,
    () => true,
  );
  return <header className={atTop ? 'at-top' : undefined}>{children}</header>;
}

export function HeaderTools({ lang, path }: { lang: Locale; path?: string }) {
  const { controls, interactive } = useContext(Playback)!;
  const ref = useHeaderMenu();

  function switchLanguage(value: Locale) {
    const menu = ref.current!;
    menu.open = false;
    menu.querySelector('summary')?.focus({ preventScroll: true });
    if (value === lang) return;
    navigateToLocale(value, path ?? stripLocale(window.location.pathname));
  }

  return (
    <details
      className="language-menu"
      name="home-navigation"
      ref={ref}
      style={{ visibility: interactive ? undefined : 'hidden' }}
      onKeyDown={menuKeyDown}
    >
      <summary aria-label={controls.language}>
        <Globe aria-hidden />
      </summary>
      <div className="language-options" role="group" aria-label={controls.language}>
        {languages.map(([code, name]) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-current={code === lang ? 'true' : undefined}
            onClick={() => switchLanguage(code)}
          >
            {name}
            {code === lang && <Check aria-hidden />}
          </button>
        ))}
      </div>
    </details>
  );
}

export function ThemeMenu() {
  const { controls, interactive } = useContext(Playback)!;
  const { theme, setTheme } = useTheme();
  const mounted = useIsClient();
  const ref = useHeaderMenu();
  const options = [
    { value: 'dark', label: controls.themeDark, Icon: Moon },
    { value: 'light', label: controls.themeLight, Icon: Sun },
    { value: 'system', label: controls.themeSystem, Icon: Monitor },
  ] as const;
  const selected = mounted ? theme : undefined;
  const current = options.find((option) => option.value === selected) ?? options[0];
  const CurrentIcon = current.Icon;

  function choose(value: (typeof options)[number]['value']) {
    const menu = ref.current!;
    menu.open = false;
    menu.querySelector('summary')?.focus({ preventScroll: true });
    setTheme(value);
  }

  return (
    <details
      className="theme-menu"
      name="home-navigation"
      ref={ref}
      style={{ visibility: interactive ? undefined : 'hidden' }}
      onKeyDown={menuKeyDown}
    >
      <summary title={controls.theme}>
        <CurrentIcon aria-hidden />
        <span>{current.label}</span>
        <ChevronRight aria-hidden className="theme-chevron" />
      </summary>
      <div className="theme-options" role="group" aria-label={controls.theme}>
        {options.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-current={selected === value ? 'true' : undefined}
            onClick={() => choose(value)}
          >
            <Icon aria-hidden />
            {label}
            {selected === value && <Check aria-hidden className="theme-check" />}
          </button>
        ))}
      </div>
    </details>
  );
}

export function MobileMenu({
  label,
  children,
  navLabel,
  download,
}: {
  label: string;
  children: ReactNode;
  navLabel?: string;
  download?: ReactNode;
}) {
  const { controls } = useContext(Playback)!;
  const ref = useHeaderMenu();
  const [open, setOpen] = useState(false);
  return (
    <details
      className="mobile-menu"
      name="home-navigation"
      ref={ref}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary aria-label={open ? controls.close : label}>{open ? <X /> : <Menu />}</summary>
      <nav
        aria-label={navLabel}
        onClick={() => {
          ref.current!.open = false;
        }}
      >
        {children}
        {download}
      </nav>
    </details>
  );
}

export function Clip({
  name,
  label,
  active = true,
}: {
  name: string;
  label: string;
  active?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const { lang, paused, controls, preview, previewing, interactive } = useContext(Playback)!;
  const [local, setLocal] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const enabled = local ?? !paused;
  const hero = name === 'hero';
  const base = hero ? '/home' : `/home/${lang}`;
  const poster = base + '/' + (hero ? 'hero-poster' : name) + '.webp';
  if (hero) preload(poster, { as: 'image', fetchPriority: 'high' });
  useEffect(() => {
    // The fixed blueprint intersects the viewport even while its chapter is hidden.
    if (hero || !interactive || (name === 'blueprint' && !active)) return;
    const el = video.current!;
    if (el.getAttribute('poster') === poster) return;
    if (!('IntersectionObserver' in window)) {
      el.poster = poster;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.poster = poster;
        observer.disconnect();
      },
      { rootMargin: '320px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active, hero, interactive, name, poster]);
  useEffect(() => {
    const el = video.current!;
    if (name === 'blueprint') el.playbackRate = 0.68;
  }, [name, base]);
  useEffect(() => {
    const el = video.current!;
    if (!active || !interactive || !enabled || previewing || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [active, interactive, enabled, previewing, base]);
  function play(restart = false) {
    const el = video.current!;
    if (restart) el.currentTime = 0;
    const next = restart || el.paused;
    setLocal(next);
    if (next) void el.play().catch(() => {});
    else el.pause();
  }
  const toggle = playing ? controls.pause : controls.play;
  return (
    <div className={'clip clip-' + name}>
      <div className="clip-view">
        <video
          key={base}
          ref={video}
          controls={!interactive}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          poster={hero ? poster : undefined}
        >
          {hero && <source src="/home/hero-loop.webm" type="video/webm" />}
          <source src={base + '/' + (hero ? 'hero-loop' : name) + '.mp4'} type="video/mp4" />
        </video>
      </div>
      {interactive && active && (
        <div className="clip-tools" role="group" aria-label={label}>
          <button onClick={() => play()} aria-label={toggle} title={toggle}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button onClick={() => play(true)} aria-label={controls.replay} title={controls.replay}>
            <RotateCcw />
          </button>
          <button
            onClick={() => preview(video.current!)}
            aria-label={controls.expand}
            title={controls.expand}
          >
            <Maximize2 />
          </button>
        </div>
      )}
    </div>
  );
}
