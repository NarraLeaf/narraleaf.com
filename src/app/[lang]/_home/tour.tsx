'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, type Transition } from 'motion/react';
import {
  Pencil,
  Eye,
  UserRound,
  MicVocal,
  MonitorCog,
  MessageCircleMore,
  Flag,
  Heart,
  Gamepad2,
  Check,
} from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Copy } from './copy';
import { Clip, useReducedMotion } from './media';
import { Demo } from './demo';

const clips = ['story', 'canvas', 'cast', 'voice', 'timeline'];
const icons = [Pencil, Eye, UserRound, MicVocal, MonitorCog];
const scenariosIcons = [MessageCircleMore, Flag, Heart, Gamepad2];
const graph = clips.length + 1;
const last = graph + 1;
const paneTransition: Transition = {
  type: 'tween',
  duration: 0.5,
  ease: [0.24, 0.58, 0.2, 1],
};
const paneExit: Transition = {
  ...paneTransition,
  opacity: { duration: 0.22, ease: 'easeOut' },
};

function useChapters(reduced: boolean | undefined) {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const ready = reduced !== undefined;

  // Resolve fragments once the static fallback has been replaced by the sticky track.
  useEffect(() => {
    if (ready && window.location.hash)
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [ready]);

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>('.stage')!;
    let animation: ReturnType<typeof animate> | undefined;
    let snapEnd = 0;
    let direction = 0;
    let distance = 0;
    let previous = 0;
    let snappedAt = -Infinity;

    // The sticky stage can grow past the viewport on short screens during the demo.
    const measure = () => {
      const { top, height } = root.getBoundingClientRect();
      const unit = (height - stage.getBoundingClientRect().height) / last;
      return { position: -top / unit, unit };
    };
    const update = () => {
      const { position } = measure();
      const progress = Math.min(last, Math.max(0, position));
      setStep(Math.round(progress));
      stage.style.setProperty('--progress', String((progress + 1) / (last + 1)));
    };
    const cancel = () => {
      animation?.stop();
      animation = undefined;
      snappedAt = -Infinity;
      distance = direction = 0;
    };
    const wheel = (event: WheelEvent) => {
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        document.querySelector('.leaf-home dialog[open], .leaf-home header details[open]')
      )
        return;

      const sign = Math.sign(event.deltaY);
      const now = performance.now();
      const gap = now - previous;
      previous = now;
      const current = measure();
      if (direction && sign !== direction) {
        cancel();
        // The browser may have consumed the tail of a reversed swipe. Put the
        // section back on its snap point before deciding where this swipe goes.
        if (Number.isFinite(snappedAt)) window.scrollTo(0, snapEnd);
      }
      const { unit } = current;
      const delta = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? unit : 1);
      const magnitude = Math.abs(delta);
      const elapsed = now - snappedAt;
      if (current.position >= last - 0.002 && sign > 0 && gap < 500) {
        event.preventDefault();
        return;
      }

      // One physical swipe can emit events for well over a second. Its tail
      // must not become a second page turn just because the snap has finished.
      if (
        elapsed < 160 ||
        (Number.isFinite(elapsed) && (gap < 220 || elapsed < 520))
      ) {
        event.preventDefault();
        return;
      }

      // A deliberate second push can interrupt the current snap. Rewind to its
      // destination first so the next page is measured from the snap target.
      snappedAt = -Infinity;
      let position = current.position;
      if (animation) {
        cancel();
        window.scrollTo(0, snapEnd);
        position = measure().position;
      }
      const next = position + delta / unit;
      const entering = position < -0.002 && next >= 0;
      const returning = position > last + 0.002 && next <= last;
      // Leave the rest of the page and both outward directions to the browser.
      if (
        !entering &&
        !returning &&
        (position < -0.002 ||
          position > last + 0.002 ||
          (position <= 0.002 && sign < 0) ||
          (position >= last - 0.002 && sign > 0))
      ) {
        cancel();
        return;
      }
      event.preventDefault();
      if (gap > 160) distance = 0;
      direction = sign;
      distance += magnitude;
      if (
        !entering &&
        !returning &&
        Math.abs(position - Math.round(position)) < 0.01 &&
        distance < 22
      )
        return;

      distance = 0;
      snappedAt = now;
      const target = sign > 0 ? Math.floor(position + 0.002) + 1 : Math.ceil(position - 0.002) - 1;
      const destination = entering ? 0 : returning ? last : Math.max(0, Math.min(last, target));
      const start = window.scrollY;
      const end = start + (destination - position) * unit;
      if (reduced) {
        window.scrollTo(0, end);
        return;
      }
      snapEnd = end;
      animation = animate(start, end, {
        type: 'tween',
        duration: 0.38 * Math.min(1, Math.sqrt(Math.abs(destination - position))),
        ease: [0.2, 0.65, 0.3, 1],
        onUpdate: (y) => window.scrollTo(0, y),
        onComplete: () => {
          animation = undefined;
        },
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('keydown', cancel);
    window.addEventListener('pointerdown', cancel);
    return () => {
      cancel();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('pointerdown', cancel);
    };
  }, [reduced]);
  return { track, step };
}

type TourProps = Pick<
  Copy,
  'sections' | 'features' | 'intro' | 'introText' | 'beyond' | 'beyondText' | 'scenarios'
> & { lang: Locale };

export function Tour({
  lang,
  sections,
  features,
  intro,
  introText,
  beyond,
  beyondText,
  scenarios,
}: TourProps) {
  const reduced = useReducedMotion();
  const { track, step } = useChapters(reduced);
  const [choice, setChoice] = useState(0);

  if (reduced === undefined) {
    return (
      <>
        <section className="wrap tour" id="features">
          <h2>{intro}</h2>
          <p>{introText}</p>
          {features.map(([title, body], i) => (
            <article className="feature" key={title}>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <Clip name={clips[i]} label={title} />
            </article>
          ))}
        </section>
        <section className="wrap" id="blueprint">
          <h2>{beyond}</h2>
          <p>{beyondText}</p>
          <Clip name="blueprint" label={beyond} />
        </section>
      </>
    );
  }

  return (
    <div ref={track} className="chapters" id="features" data-chapter="">
      <div className="tour-links">
        <a href="#try">{sections.tryIt}</a>
        <a href="#agent">{sections.skip}</a>
      </div>
      <span
        id="blueprint"
        data-chapter=""
        tabIndex={-1}
        style={{ top: `calc(var(--unit) * ${graph})` }}
      />
      <span id="try" data-chapter="" tabIndex={-1} style={{ top: `calc(var(--unit) * ${last})` }} />
      <div className="stage">
        <section className="wrap chapter" aria-hidden={step >= graph} inert={step >= graph}>
          <h2>{intro}</h2>
          <p>{introText}</p>
          <div className="feature-stage" data-fan={step === 0}>
            {features.map(([title, body], i) => {
              const Icon = icons[i],
                active = step === i + 1;
              const fan = step === 0;
              const offset = i - 2;
              return (
                <div className="scene-feature" key={title} inert={!active}>
                  <article aria-hidden={!active}>
                    <Icon />
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                  <motion.div
                    className="pane"
                    initial={false}
                    animate={
                      fan
                        ? {
                            x: offset * 20 + '%',
                            y: Math.abs(offset) * 5 + '%',
                            rotate: offset * 6,
                            scale: 0.73,
                            opacity: 1,
                          }
                        : active
                          ? { x: '29%', y: '0%', rotate: 0, scale: 1, opacity: 1 }
                          : {
                              x: offset < 0 ? '-106%' : '106%',
                              y: i % 2 ? '-58%' : '58%',
                              rotate: offset * 15,
                              scale: 0.7,
                              opacity: 0,
                            }
                    }
                    transition={
                      reduced ? { duration: 0 } : fan || active ? paneTransition : paneExit
                    }
                    style={{ zIndex: active ? 6 : 3 - Math.abs(offset) }}
                    aria-hidden={!active && !fan}
                  >
                    <Clip name={clips[i]} label={title} active={active} />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </section>
        <section
          className="wrap chapter beyond"
          aria-hidden={step < graph}
          inert={step < graph}
          data-open={step === last}
        >
          <h2>{beyond}</h2>
          <p>{beyondText}</p>
          <div className="blueprint">
            <div className="graph" inert={step !== graph}>
              <Clip name="blueprint" label={beyond} active={step >= graph} />
            </div>
            <div className="scenario" inert={step !== last} aria-hidden={step !== last}>
              <div className="options" role="group" aria-label={sections.tryIt}>
                {scenarios.map(([title, body], i) => {
                  const Icon = scenariosIcons[i];
                  return (
                    <button
                      key={title}
                      aria-pressed={choice === i}
                      aria-controls="example"
                      onClick={() => setChoice(i)}
                    >
                      <strong>
                        <Icon />
                        {title}
                        {choice === i && <Check />}
                      </strong>
                      <span>{body}</span>
                    </button>
                  );
                })}
              </div>
              <div id="example">
                {scenarios.map(([title], i) => (
                  <div key={title} aria-hidden={choice !== i} inert={choice !== i}>
                    <Demo choice={i} lang={lang} active={step === last && choice === i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <div className="tour-progress" aria-hidden="true">
          <span />
        </div>
      </div>
      <div aria-hidden="true" style={{ height: `calc(var(--unit) * ${last})` }} />
    </div>
  );
}
