'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './MotionBrand.module.css';

const NAME = 'MotionGraphicsPrompts';
const MARK = '/brand/motion-mark.png';
const SESSION_KEY = 'graphicmotion.brandIntro.v1';
const DURATION = 1900;

/** Replace only the text inside the existing header link with this component. */
export function MotionBrand({ className = '' }: { className?: string }) {
  return (
    <span className={`${styles.brand} ${className}`}>
      <Image src={MARK} width={768} height={551} alt="" priority unoptimized
        className={styles.headerMark} data-motion-brand-mark="true" />
      <span className={styles.name} data-motion-brand-name="true">{NAME}</span>
    </span>
  );
}

/** Mount once in the homepage or root layout, alongside the existing content. */
export function MotionIntro() {
  const [visible, setVisible] = useState(true);
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SESSION_KEY) === '1'; } catch { /* storage disabled */ }
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.visibilityState === 'hidden') {
      setVisible(false);
      return;
    }
    const mark = logo.current;
    const background = backdrop.current;
    const cover = overlay.current;
    if (!mark || !background || !cover) { setVisible(false); return; }
    let done = false;
    let frame = 0;
    let timer = 0;
    const animations: Animation[] = [];
    let target: HTMLElement | null = null;
    let word: HTMLElement | null = null;
    let oldVisibility = '';
    let oldOpacity = '';
    const restore = () => {
      if (target) target.style.visibility = oldVisibility;
      if (word) word.style.opacity = oldOpacity;
    };
    const finish = () => {
      if (done) return;
      done = true;
      restore();
      animations.forEach(a => a.cancel());
      if (cover) cover.style.display = 'none';
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* storage disabled */ }
      setVisible(false);
    };
    // Always release the page, even if a browser lacks Web Animations support.
    timer = window.setTimeout(finish, DURATION + 80);
    const onVisibility = () => { if (document.visibilityState === 'hidden') finish(); };
    const onMotionPreference = (event: MediaQueryListEvent) => { if (event.matches) finish(); };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotionPreference);
    frame = requestAnimationFrame(() => {
      if (done) return;
      // Prefer the visible header icon. If unavailable, simply fade out in place.
      target = Array.from(document.querySelectorAll<HTMLElement>('[data-motion-brand-mark]'))
        .find(el => el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0) ?? null;
      word = target?.parentElement?.querySelector<HTMLElement>('[data-motion-brand-name]') ?? null;
      if (typeof mark.animate !== 'function') return;
      cover.dataset.enhanced = 'true';
      const from = mark.getBoundingClientRect();
      const to = target?.getBoundingClientRect();
      const canMove = !!to && to.width > 0 && from.width > 0;
      if (canMove && target && to) {
        oldVisibility = target.style.visibility;
        target.style.visibility = 'hidden';
        if (word) { oldOpacity = word.style.opacity; word.style.opacity = '0'; }
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const scale = to.width / from.width;
        animations.push(mark.animate([
          { transform: 'scale(.88)', opacity: 0.2, offset: 0 },
          { transform: 'scale(1)', opacity: 1, offset: 0.2 },
          { transform: 'scale(1)', opacity: 1, offset: 0.42, easing: 'cubic-bezier(.55,0,.2,1)' },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1, offset: 0.92 },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1, offset: 1 },
        ], { duration: DURATION, fill: 'forwards' }));
        if (word) animations.push(word.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 450, delay: 1330, easing: 'ease-out', fill: 'forwards',
        }));
      } else {
        animations.push(mark.animate([
          { transform: 'scale(.88)', opacity: .2 },
          { transform: 'scale(1)', opacity: 1, offset: .3 },
          { transform: 'scale(1)', opacity: 1, offset: .55 },
          { transform: 'scale(.94)', opacity: 0 },
        ], { duration: DURATION, fill: 'forwards' }));
      }
      // Optional opt-in staggered reveal; existing layout and handlers are untouched.
      const revealDelays: Record<string, number> = {
        panel: 800, headline: 970, description: 1050, actions: 1150, card: 1260, footer: 1430,
      };
      const counters: Record<string, number> = {};
      document.querySelectorAll<HTMLElement>('[data-motion-reveal]').forEach(el => {
        const kind = el.dataset.motionReveal ?? '';
        if (!(kind in revealDelays)) return;
        const index = counters[kind] ?? 0;
        counters[kind] = index + 1;
        const delay = Math.min(revealDelays[kind] + index * 70, 1480);
        animations.push(el.animate([
          { opacity: 0, translate: '0 10px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 400, delay, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'both' }));
      });
      animations.push(background.animate([
        { opacity: 1, offset: 0 }, { opacity: 1, offset: .42 }, { opacity: 0, offset: .92 }, { opacity: 0, offset: 1 },
      ], { duration: DURATION, easing: 'ease-in-out', fill: 'forwards' }));
      // The cover remains on top only during the intro; reduced motion and cleanup restore it.
      animations[0].onfinish = finish;
    });
    return () => {
      done = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotionPreference);
      animations.forEach(a => a.cancel());
      restore();
    };
  }, []);

  if (!visible) return null;
  return (
    <div ref={overlay} className={styles.overlay} aria-hidden="true">
      <div ref={backdrop} className={styles.backdrop} />
      <div ref={logo} className={styles.heroMark}>
        <Image src={MARK} width={768} height={551} alt="" priority unoptimized className={styles.splashImage} />
        <span className={styles.sheen} />
      </div>
    </div>
  );
}
