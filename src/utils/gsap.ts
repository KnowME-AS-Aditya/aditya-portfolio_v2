// src/utils/gsap.ts
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type React from 'react';

/**
 * Central GSAP wrapper for the project.
 * - Registers ScrollTrigger once (safe on SSR).
 * - Exports useful helpers to keep components tidy.
 *
 * Usage in components:
 *   import gsap, { withGsapContext, staggerReveal } from '../../utils/gsap';
 */

// register plugin only in browser
if (typeof window !== 'undefined' && typeof gsap !== 'undefined') {
  try {
    gsap.registerPlugin(ScrollTrigger);
  } catch (e) {
    // fail silently in weird environments; logging optional
    // console.warn('GSAP plugin registration failed', e);
  }
}

/**
 * Scoped GSAP context helper (auto cleanup).
 * Pass a ref and a callback that creates tweens/timelines.
 * Returns a cleanup function (same as ctx.revert()).
 */
export const withGsapContext = (ref: React.RefObject<Element> | null, fn: () => void) => {
  if (!ref || !ref.current) return () => {};
  // gsap.context is safe to call in browsers; TypeScript knows its type from gsap package
  const ctx = gsap.context(fn, ref.current);
  return () => ctx.revert();
};

/**
 * Small convenience for simple stagger reveals.
 * Keeps ease/duration consistent across components.
 */
export const staggerReveal = (
  targets: gsap.TweenTarget,
  options: Partial<gsap.TweenVars> = {}
) => {
  return gsap.from(targets, {
    opacity: 0,
    y: 28,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.12,
    ...options,
  });
};

export default gsap;
