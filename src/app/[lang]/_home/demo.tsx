import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Heart,
  Sun,
  Gamepad2,
  ArrowDown,
  Send,
  RotateCcw,
  CheckCheck,
  Workflow,
  ZoomIn,
} from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { useImagePreview } from './media';

function AffinityBlueprint({ lang }: { lang: Locale }) {
  const previewImage = useImagePreview();
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);
  const image = `/home/affinity-${lang}.png`;
  const label = { zh: '好感度蓝图', en: 'Affinity blueprint', ja: '好感度のブループリント' }[lang];

  useEffect(() => {
    if (!hover) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') setHover(false);
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [hover]);

  return (
    <button
      type="button"
      className="affinity-blueprint"
      aria-label={label}
      aria-haspopup="dialog"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onClick={() => {
        setHover(false);
        previewImage(image, label);
      }}
    >
      <Workflow aria-hidden />
      <span className="affinity-map" aria-hidden data-visible={hover && ready}>
        <Image
          unoptimized
          loading="eager"
          src={image}
          width={2748}
          height={1852}
          alt=""
          onLoad={() => setReady(true)}
        />
        <ZoomIn />
      </span>
    </button>
  );
}

export function Demo({ choice, lang, active }: { choice: number; lang: Locale; active: boolean }) {
  const t = (zh: string, en: string, ja: string) => ({ zh, en, ja })[lang];
  const [value, update] = useState(0);
  const actions = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  function setValue(next: number) {
    restoreFocus.current = !!actions.current?.contains(document.activeElement);
    update(next);
  }
  useLayoutEffect(() => {
    const group = actions.current;
    if (
      restoreFocus.current &&
      group &&
      (!group.contains(document.activeElement) || document.activeElement?.matches(':disabled'))
    ) {
      group.querySelector<HTMLButtonElement>('button:enabled')?.focus();
    }
    restoreFocus.current = false;
  }, [value]);
  const needle = useRef<HTMLDivElement>(null);
  const reset = t('再试一次', 'Try again', 'もう一度');
  const replay = <button onClick={() => setValue(0)}>{reset}</button>;
  if (choice === 0) {
    const Action = [ArrowDown, Send, RotateCcw][value];
    return (
      <div className="demo chat">
        <div>
          <div className="chat-avatar" aria-hidden>
            <svg viewBox="0 0 40 40">
              <circle cx="27" cy="13" r="6" fill="#ffedce" />
              <path d="M0 28 11 14 24 25 31 19 40 29V40H0Z" fill="#6175a1" />
              <path d="M0 22 9 28 19 23 26 30 40 24V40H0Z" fill="#213653" />
              <path d="M0 32 24 30 40 32V40H0Z" fill="#6ca4c1" />
            </svg>
          </div>
          <strong>{t('泽', 'Zee', '澤')}</strong>
          {value === 0 && <small>{t('1 条未读', '1 unread', '未読 1')}</small>}
        </div>
        <div className="messages" aria-live="polite">
          <span>
            {t(
              '你还在调查那盘蓝色的磁带吗？',
              'Still looking into that blue tape?',
              'まだあの青いテープを調べてる？',
            )}
            <time>22:07</time>
          </span>
          <span>
            {t(
              '我看见了，它每隔十分钟就会响一次',
              'Yes — It plays every ten minutes',
              'うん　10 分ごとに音がするんだ',
            )}
            <time>
              22:07
              <CheckCheck aria-hidden />
            </time>
          </span>
          {value >= 1 && (
            <span>
              {t(
                '翻过来，背面有个日期',
                'Turn it over — There’s a date on the back',
                '裏を見て　日付が書いてあるよ',
              )}
              <time>22:08</time>
            </span>
          )}
          {value === 2 && (
            <span>
              {t('等等……这是明天！', 'Wait… that’s tomorrow!', '待って……明日だ！')}
              <time>
                22:08
                <CheckCheck aria-hidden />
              </time>
            </span>
          )}
        </div>
        <div ref={actions}>
          <button onClick={() => setValue((value + 1) % 3)}>
            <Action aria-hidden />
            {value === 0
              ? t('查看未读消息', 'Read message', '未読を見る')
              : value === 1
                ? t('发送回复', 'Send reply', '返信する')
                : reset}
          </button>
        </div>
      </div>
    );
  }
  if (choice === 1)
    return (
      <div className="demo">
        <div>
          <Sun />
          {t('放学后', 'After school', '放課後')}
        </div>
        <div aria-live="polite">
          <strong>
            {t('体力', 'Energy', '体力')} · {3 - value}/3
          </strong>
          <progress aria-label={t('体力', 'Energy', '体力')} value={3 - value} max={3} />
          <p>
            {
              [
                t('天黑前，还能去哪儿？', 'Where to before sunset?', '日暮れまでどこに行こう？'),
                t(
                  '在图书馆发现一封信',
                  'You find a letter in a library book',
                  '図書館で手紙を見つけた',
                ),
                t(
                  '在操场遇到了田径队长',
                  'You meet the track captain on the field',
                  '校庭で陸上部の部長に会った',
                ),
                t('夜幕降临，该回家了', 'Time to head home', '夜になった　帰ろう'),
              ][value]
            }
          </p>
        </div>
        <div ref={actions}>
          {value === 3 ? (
            replay
          ) : (
            <>
              <button disabled={value === 1} onClick={() => setValue(value + 1)}>
                {t('读书', 'Read', '読書')} −1
              </button>
              <button disabled={value > 1} onClick={() => setValue(value + 2)}>
                {t('跑步', 'Run', '走る')} −2
              </button>
            </>
          )}
        </div>
      </div>
    );
  if (choice === 2)
    return (
      <div className="demo affinity">
        <div>
          <Heart />
          Miki
        </div>
        <div className="affinity-readout" aria-live="polite">
          {active && <AffinityBlueprint lang={lang} />}
          <strong>
            {t('好感度', 'Affinity', '好感度')} · {20 + value}%
          </strong>
          <progress aria-label={t('好感度', 'Affinity', '好感度')} value={20 + value} max={100} />
          <p>
            {value === 80
              ? t('已解锁「樱花树下」', 'Unlocked “Cherry blossoms”', '「桜の木の下」を解放')
              : t(
                  '好感度达到 100% 时解锁新剧情',
                  'Reach 100% to unlock a scene',
                  '100% で新しいシーンを解放',
                )}
          </p>
        </div>
        <div ref={actions}>
          {value === 80 ? (
            replay
          ) : (
            <>
              <button onClick={() => setValue(Math.min(80, value + 20))}>
                {t('聊天', 'Chat', '話す')} +20
              </button>
              <button onClick={() => setValue(Math.min(80, value + 40))}>
                {t('送花', 'Flowers', '花を贈る')} +40
              </button>
            </>
          )}
        </div>
      </div>
    );
  function hit() {
    const marker = needle.current!;
    const bar = marker.parentElement!.getBoundingClientRect();
    const x = (marker.getBoundingClientRect().left - bar.left) / bar.width;
    setValue(x >= 0.36 && x <= 0.64 ? 2 : 3);
  }
  return (
    <div className="demo">
      <div>
        <Gamepad2 />
        QTE
      </div>
      <div aria-live="polite">
        <strong>
          {
            [
              t('准备好了吗？', 'Ready?', '準備はいい？'),
              t('停在蓝色区域', 'Stop inside the blue zone', '青い範囲で止めよう'),
              t('完美命中！', 'Perfect!', '成功！'),
              t('差一点！', 'So close!', '惜しい！'),
            ][value]
          }
        </strong>
        <div className="timing">
          {value > 0 && (
            <div
              ref={needle}
              style={{ animationPlayState: active && value === 1 ? 'running' : 'paused' }}
            />
          )}
        </div>
      </div>
      <div ref={actions}>
        <button
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            if (value === 1) hit();
            else setValue(value === 0 ? 1 : 0);
          }}
        >
          {value === 0
            ? t('开始', 'Start', 'スタート')
            : value === 1
              ? t('点击或按空格', 'Click or Space', 'クリック / スペース')
              : reset}
        </button>
      </div>
    </div>
  );
}
