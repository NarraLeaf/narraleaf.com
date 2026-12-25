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
    let reverseDistance = 0;
    let distance = 0;
    let distanceAt = -Infinity;
    let previous = -Infinity;
    let previousDelta = 0;
    let snappedAt = -Infinity;
    let settleTimer: number | undefined;
    let previousPosition = Number.NaN;
    let boundaryLock: number | undefined;
    let exiting = false;
    let exitSettled = false;
    let nativeTouch = false;
    let touchGestureActive = false;
    let nativeTouchTimer: number | undefined;
    let touch:
      | {
          x: number;
          y: number;
          lastY: number;
          startedAt: number;
          startScroll: number;
          step: number;
          axis: 'x' | 'y' | null;
          active: boolean;
          exit: boolean;
        }
      | undefined;

    // The sticky stage can grow past the viewport on short screens during the demo.
    const measure = () => {
      const { top, height } = root.getBoundingClientRect();
      const unit = (height - stage.getBoundingClientRect().height) / last;
      return {
        position: unit > 0 ? -top / unit : 0,
        unit: unit > 0 ? unit : 1,
        start: window.scrollY + top,
      };
    };
    const exitScrollPosition = (current: ReturnType<typeof measure>) => {
      const next = document.getElementById('agent');
      if (!next) return current.start + last * current.unit + stage.getBoundingClientRect().height;
      const margin = Number.parseFloat(getComputedStyle(next).scrollMarginTop) || 0;
      return window.scrollY + next.getBoundingClientRect().top - margin;
    };
    const exitDestination = (current: ReturnType<typeof measure>) => {
      const target = exitScrollPosition(current);
      return current.position + (target - window.scrollY) / current.unit;
    };
    const clearSettle = () => {
      if (settleTimer === undefined) return;
      window.clearTimeout(settleTimer);
      settleTimer = undefined;
    };
    const clearNativeTouchTimer = () => {
      if (nativeTouchTimer === undefined) return;
      window.clearTimeout(nativeTouchTimer);
      nativeTouchTimer = undefined;
    };
    const releaseNativeTouch = () => {
      clearNativeTouchTimer();
      nativeTouchTimer = window.setTimeout(() => {
        nativeTouchTimer = undefined;
        nativeTouch = false;
        boundaryLock = undefined;
      }, 160);
    };
    const resetWheel = () => {
      previous = -Infinity;
      previousDelta = 0;
      direction = 0;
      reverseDistance = 0;
      distance = 0;
      distanceAt = -Infinity;
      snappedAt = -Infinity;
    };
    const stopAnimation = (finish = false) => {
      const target = snapEnd;
      const active = animation !== undefined;
      animation?.stop();
      animation = undefined;
      exiting = false;
      if (finish && active) window.scrollTo(0, target);
    };
    const snapTo = (
      destination: number,
      position: number,
      unit: number,
      at: number,
      snapDirection: number,
    ) => {
      const start = window.scrollY;
      const end = start + (destination - position) * unit;
      const leave = destination > last + 0.002;
      clearSettle();
      snapEnd = end;
      snappedAt = at;
      if (snapDirection) direction = snapDirection;
      animation?.stop();
      animation = undefined;
      exiting = leave;
      exitSettled = false;
      if (reduced || Math.abs(end - start) < 0.5) {
        window.scrollTo(0, end);
        exiting = false;
        if (leave) exitSettled = true;
        return;
      }
      animation = animate(start, end, {
        type: 'tween',
        duration: 0.38 * Math.sqrt(Math.abs(destination - position)),
        ease: [0.2, 0.65, 0.3, 1],
        onUpdate: (y) => window.scrollTo(0, y),
        onComplete: () => {
          animation = undefined;
          exiting = false;
          if (leave) exitSettled = true;
        },
      });
    };
    const scheduleSettle = () => {
      clearSettle();
      settleTimer = window.setTimeout(() => {
        settleTimer = undefined;
        if (animation || touch?.active) return;
        const current = measure();
        if (
          !Number.isFinite(current.position) ||
          current.position <= 0.002 ||
          current.position >= last - 0.002
        )
          return;
        const destination = Math.max(0, Math.min(last, Math.round(current.position)));
        if (Math.abs(current.position - destination) < 0.01) return;
        resetWheel();
        snapTo(
          destination,
          current.position,
          current.unit,
          performance.now(),
          Math.sign(destination - current.position),
        );
      }, 140);
    };
    const update = () => {
      const current = measure();
      let { position } = current;
      if (nativeTouch) {
        if (boundaryLock === undefined && Number.isFinite(previousPosition)) {
          if (previousPosition <= 0.002 && position > 0.002) boundaryLock = 0;
          else if (previousPosition >= last - 0.002 && position < last - 0.002)
            boundaryLock = last;
        }
        if (boundaryLock === 0) {
          if (position < -0.002) boundaryLock = undefined;
          else if (position > 0.002) {
            window.scrollTo(0, current.start);
            position = 0;
          }
        } else if (boundaryLock === last) {
          if (position > last + 0.002) boundaryLock = undefined;
          else if (position < last - 0.002) {
            window.scrollTo(0, current.start + last * current.unit);
            position = last;
          }
        }
        if (!touchGestureActive) releaseNativeTouch();
      } else if (boundaryLock !== undefined) {
        boundaryLock = undefined;
      }
      if (position < last - 0.002) exitSettled = false;
      previousPosition = position;
      const progress = Math.min(last, Math.max(0, position));
      setStep(Math.round(progress));
      stage.style.setProperty('--progress', String((progress + 1) / (last + 1)));
      if (
        !animation &&
        !touch?.active &&
        Number.isFinite(position) &&
        position > 0.002 &&
        position < last - 0.002 &&
        Math.abs(position - Math.round(position)) > 0.01
      ) {
        scheduleSettle();
      } else if (
        settleTimer !== undefined &&
        (animation ||
          touch?.active ||
          position <= 0.002 ||
          position >= last - 0.002 ||
          Math.abs(position - Math.round(position)) < 0.01)
      ) {
        clearSettle();
      }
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
      if (!sign) return;
      const now = performance.now();
      const gap = now - previous;
      const current = measure();
      const delta = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? current.unit : 1);
      const magnitude = Math.abs(delta);
      if (!magnitude) return;
      const fading = previousDelta > 0 && magnitude < previousDelta - 0.5;
      const elapsed = now - snappedAt;
      const renewed =
        !Number.isFinite(previous) ||
        gap >= 220 ||
        (!fading && gap >= 70) ||
        (Number.isFinite(elapsed) &&
          elapsed >= 160 &&
          magnitude >= 22 &&
          magnitude > previousDelta * 1.6);
      previous = now;
      previousDelta = magnitude;

      if (exiting) {
        event.preventDefault();
        return;
      }
      if (exitSettled) {
        if (sign > 0 && !renewed) {
          event.preventDefault();
          return;
        }
        exitSettled = false;
        stopAnimation(false);
        resetWheel();
        return;
      }

      const roughNext = current.position + delta / current.unit;
      const entering = current.position < -0.002 && roughNext >= 0;
      const returning = current.position > last + 0.002 && roughNext <= last;

      // Once the track has ended, hand scrolling back to the browser. Keep
      // only the returning edge so an upward swipe can re-enter the last step.
      if (
        !entering &&
        !returning &&
        (current.position < -0.002 || current.position > last + 0.002)
      ) {
        stopAnimation(false);
        resetWheel();
        return;
      }

      const atStart = Math.abs(current.position) <= 0.002 && sign < 0;
      const atEnd = Math.abs(current.position - last) <= 0.002 && sign > 0;
      if (!entering && !returning && (atStart || atEnd)) {
        // Absorb a momentum tail at the boundary, but release a deliberate
        // new push without requiring a long fixed pause.
        if (Number.isFinite(snappedAt) && !renewed) {
          event.preventDefault();
          return;
        }
        stopAnimation(true);
        if (atEnd && sign > 0) {
          const leaving = measure();
          const target = exitScrollPosition(leaving);
          if (target > window.scrollY + 0.5) {
            event.preventDefault();
            snapTo(exitDestination(leaving), leaving.position, leaving.unit, now, 1);
            return;
          }
        }
        resetWheel();
        return;
      }

      let position = current.position;
      let { unit } = current;
      if (direction && sign !== direction) {
        if (animation) {
          // Ignore small reverse jitter during a snap. If the user really
          // reverses, settle onto the current snap target and move back from
          // that integer step instead of cancelling halfway.
          reverseDistance = gap > 160 ? magnitude : reverseDistance + magnitude;
          if (reverseDistance < 22) {
            event.preventDefault();
            return;
          }
          stopAnimation(true);
          const settled = measure();
          position = settled.position;
          unit = settled.unit;
          snappedAt = -Infinity;
          distance = 22;
          distanceAt = now;
          direction = sign;
          reverseDistance = 0;
        } else {
          direction = sign;
          distance = 0;
          distanceAt = now;
          snappedAt = -Infinity;
          reverseDistance = 0;
        }
      } else {
        reverseDistance = 0;
      }

      if (
        Number.isFinite(snappedAt) &&
        !renewed &&
        (fading || gap < 160 || elapsed < 520)
      ) {
        event.preventDefault();
        return;
      }

      // A deliberate renewed push finishes the current snap target first so
      // the next card is always calculated from a whole step.
      if (animation) {
        stopAnimation(true);
        const settled = measure();
        position = settled.position;
        unit = settled.unit;
        snappedAt = -Infinity;
        distance = 0;
        distanceAt = now;
      }

      const next = position + delta / unit;
      const enteringNow = position < -0.002 && next >= 0;
      const returningNow = position > last + 0.002 && next <= last;
      // Leave the rest of the page and both outward directions to the browser.
      if (
        !enteringNow &&
        !returningNow &&
        (position < -0.002 ||
          position > last + 0.002 ||
          (position <= 0.002 && sign < 0) ||
          (position >= last - 0.002 && sign > 0))
      ) {
        stopAnimation(false);
        resetWheel();
        return;
      }

      event.preventDefault();
      direction = sign;
      if (now - distanceAt > 600) distance = 0;
      distanceAt = now;
      distance += magnitude;
      if (
        !enteringNow &&
        !returningNow &&
        Math.abs(position - Math.round(position)) < 0.01 &&
        distance < 22
      )
        return;

      distance = 0;
      const target =
        sign > 0 ? Math.floor(position + 0.002) + 1 : Math.ceil(position - 0.002) - 1;
      const destination = enteringNow
        ? 0
        : returningNow
          ? last
          : Math.max(0, Math.min(last, target));
      snapTo(destination, position, unit, now, sign);
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      let sign = 0;
      if (event.key === 'ArrowDown' || event.key === 'PageDown') sign = 1;
      else if (event.key === 'ArrowUp' || event.key === 'PageUp') sign = -1;
      else if (event.key === ' ') sign = event.shiftKey ? -1 : 1;
      if (!sign) return;
      if (exiting) {
        event.preventDefault();
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (
        target?.closest(
          'a, button, input, textarea, select, summary, video, [contenteditable="true"]',
        )
      )
        return;
      const rect = root.getBoundingClientRect();
      if (rect.top > 1 || rect.bottom <= 0) return;
      const current = measure();
      if (current.position < -0.002 || current.position > last + 0.002) return;
      if (current.position <= 0.002 && sign < 0) {
        stopAnimation(true);
        resetWheel();
        return;
      }
      if (current.position >= last - 0.002 && sign > 0) {
        stopAnimation(true);
        const leaving = measure();
        const target = exitScrollPosition(leaving);
        if (target > window.scrollY + 0.5) {
          event.preventDefault();
          clearSettle();
          resetWheel();
          snapTo(exitDestination(leaving), leaving.position, leaving.unit, performance.now(), 1);
          return;
        }
        resetWheel();
        return;
      }
      event.preventDefault();
      clearSettle();
      stopAnimation(true);
      const settled = measure();
      const targetStep = Math.max(
        0,
        Math.min(
          last,
          sign > 0
            ? Math.floor(settled.position + 0.002) + 1
            : Math.ceil(settled.position - 0.002) - 1,
        ),
      );
      if (Math.abs(targetStep - settled.position) < 0.002) return;
      resetWheel();
      snapTo(targetStep, settled.position, settled.unit, performance.now(), sign);
    };
    const touchStart = (event: TouchEvent) => {
      if (
        event.touches.length !== 1 ||
        document.querySelector('.leaf-home dialog[open], .leaf-home header details[open]')
      )
        return;
      touchGestureActive = true;
      nativeTouch = true;
      clearNativeTouchTimer();
      if (exiting) return;
      const rect = root.getBoundingClientRect();
      if (rect.top > 1 || rect.bottom <= 0) return;
      const initial = measure();
      if (initial.position < -0.002 || initial.position > last + 0.002) return;
      // This gesture is owned by the pager; clear any boundary catch left by
      // the previous native fling so a quick follow-up swipe can advance.
      nativeTouch = false;
      boundaryLock = undefined;
      exitSettled = false;
      clearNativeTouchTimer();
      stopAnimation(true);
      clearSettle();
      const current = measure();
      const stepIndex = Math.max(0, Math.min(last, Math.round(current.position)));
      const startScroll = current.start + stepIndex * current.unit;
      if (Math.abs(startScroll - window.scrollY) > 0.5) window.scrollTo(0, startScroll);
      resetWheel();
      const point = event.touches.item(0);
      if (!point) return;
      touch = {
        x: point.clientX,
        y: point.clientY,
        lastY: point.clientY,
        startedAt: performance.now(),
        startScroll,
        step: stepIndex,
        axis: null,
        active: false,
        exit: false,
      };
    };
    const touchMove = (event: TouchEvent) => {
      if (exiting) {
        if (event.cancelable) event.preventDefault();
        return;
      }
      if (!touch || event.touches.length !== 1) return;
      const point = event.touches.item(0);
      if (!point) return;
      const dx = point.clientX - touch.x;
      const dy = point.clientY - touch.y;
      if (!touch.axis) {
        if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
        touch.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (touch.axis === 'x') {
          nativeTouch = true;
          boundaryLock = undefined;
          touch = undefined;
          return;
        }
        const scrollDirection = dy < 0 ? 1 : -1;
        if (touch.step === 0 && scrollDirection < 0) {
          nativeTouch = true;
          boundaryLock = undefined;
          touch = undefined;
          return;
        }
        touch.exit = touch.step === last && scrollDirection > 0;
        touch.active = true;
      }
      if (!touch.active) return;
      event.preventDefault();
      touch.lastY = point.clientY;
      const current = measure();
      const minStep = Math.max(0, touch.step - 1);
      const raw = touch.startScroll - dy;
      const low = current.start + minStep * current.unit;
      const high = touch.exit
        ? exitScrollPosition(current)
        : current.start + Math.min(last, touch.step + 1) * current.unit;
      window.scrollTo(0, Math.max(low, Math.min(Math.max(low, high), raw)));
    };
    const touchEnd = (event: TouchEvent) => {
      if (event.touches.length === 0) {
        touchGestureActive = false;
        releaseNativeTouch();
      }
      if (!touch) return;
      const state = touch;
      touch = undefined;
      if (!state.active) return;
      const point = event.changedTouches.item(0);
      const endY = point?.clientY ?? state.lastY;
      const dy = endY - state.y;
      const elapsed = Math.max(1, performance.now() - state.startedAt);
      const moved = Math.abs(dy) >= 28 || Math.abs(dy) / elapsed >= 0.25;
      const sign = moved ? (dy < 0 ? 1 : -1) : 0;
      const current = measure();
      if (state.exit && sign > 0) {
        const target = exitScrollPosition(current);
        const destination = current.position + (target - window.scrollY) / current.unit;
        resetWheel();
        if (Math.abs(destination - current.position) < 0.005) return;
        snapTo(destination, current.position, current.unit, performance.now(), 1);
        return;
      }
      const destination = Math.max(0, Math.min(last, state.step + sign));
      if (Math.abs(current.position - destination) < 0.005) {
        resetWheel();
        return;
      }
      resetWheel();
      snapTo(
        destination,
        current.position,
        current.unit,
        performance.now(),
        sign || (destination < state.step ? -1 : 1),
      );
    };
    const touchCancel = (event: TouchEvent) => {
      if (event.touches.length === 0) {
        touchGestureActive = false;
        releaseNativeTouch();
      }
      if (!touch) return;
      const state = touch;
      touch = undefined;
      if (!state.active) return;
      const current = measure();
      resetWheel();
      if (Math.abs(current.position - state.step) >= 0.005) {
        snapTo(
          state.step,
          current.position,
          current.unit,
          performance.now(),
          state.step < current.position ? -1 : 1,
        );
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', keydown);
    window.addEventListener('touchstart', touchStart, { passive: true });
    window.addEventListener('touchmove', touchMove, { passive: false });
    window.addEventListener('touchend', touchEnd, { passive: true });
    window.addEventListener('touchcancel', touchCancel, { passive: true });
    return () => {
      clearSettle();
      clearNativeTouchTimer();
      stopAnimation();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchmove', touchMove);
      window.removeEventListener('touchend', touchEnd);
      window.removeEventListener('touchcancel', touchCancel);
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
  const graphArea = useRef<HTMLDivElement>(null);
  const graphSlot = useRef<HTMLSpanElement>(null);
  const beyondSection = useRef<HTMLElement>(null);
  const beyondCopy = useRef<HTMLDivElement>(null);

  // The blueprint is viewport-fixed so it can serve as a true full-bleed
  // background, then animate back into the normal graph slot in the chapter.
  // Measure one step early so expanding out of the slot animates as well.
  useEffect(() => {
    if (step < graph - 1) return;
    const area = graphArea.current;
    const slot = graphSlot.current;
    const section = beyondSection.current;
    const copy = beyondCopy.current;
    if (!area || !slot || !section || !copy) return;
    const measure = () => {
      const rect = slot.getBoundingClientRect();
      area.style.setProperty('--graph-slot-top', `${rect.top}px`);
      area.style.setProperty('--graph-slot-left', `${rect.left}px`);
      area.style.setProperty('--graph-slot-width', `${rect.width}px`);
      area.style.setProperty('--graph-slot-height', `${rect.height}px`);
      // Centre the heading over the full-bleed blueprint in the focus step,
      // ignoring the current slide offset so the target stays stable.
      const style = window.getComputedStyle(copy);
      let offset = 0;
      if (style.translate && style.translate !== 'none') {
        const parts = style.translate.split(' ');
        offset = Number.parseFloat(parts.length > 1 ? parts[1] : parts[0]) || 0;
      }
      const box = copy.getBoundingClientRect();
      const center = (box.top + box.bottom) / 2 - offset;
      section.style.setProperty('--beyond-shift', `${window.innerHeight / 2 - center}px`);
    };
    measure();
    const frame = window.requestAnimationFrame(measure);
    const settle = window.setTimeout(measure, 520);
    window.addEventListener('resize', measure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener('resize', measure);
    };
  }, [step]);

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
          ref={beyondSection}
          className="wrap chapter beyond"
          aria-hidden={step < graph}
          inert={step < graph}
          data-state={
            step === graph - 1
              ? 'next'
              : step === graph
                ? 'focus'
                : step === last
                  ? 'examples'
                  : 'rest'
          }
        >
          <div ref={beyondCopy} className="beyond-copy">
            <h2>{beyond}</h2>
            <p>{beyondText}</p>
          </div>
          <div ref={graphArea} className="blueprint">
            <span ref={graphSlot} className="graph-slot" aria-hidden />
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
