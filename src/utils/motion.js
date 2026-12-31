import { gsap } from 'gsap';

/**
 * Shared motion tokens to keep timing and easing consistent across all sections.
 */
export const MOTION = {
  ease: {
    entrance: 'power3.out',
    smooth: 'power2.out',
    scrub: 'none',
  },
  duration: {
    fast: 0.35,
    base: 0.6,
    slow: 0.85,
  },
  stagger: {
    tight: 0.05,
    base: 0.09,
    relaxed: 0.14,
  },
  triggerStart: 'top 84%',
};

/**
 * Runs a GSAP setup callback with responsive desktop/mobile flags while
 * respecting `prefers-reduced-motion: reduce`.
 */
export function runResponsiveMotion(callback) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { isDesktop, isMobile } = context.conditions;
      return callback({ isDesktop: Boolean(isDesktop), isMobile: Boolean(isMobile) });
    }
  );

  return mm;
}

/**
 * Scroll-triggered vertical + opacity reveal with automatic cleanup of inline props.
 */
export function animateSectionReveal(targets, trigger, options = {}) {
  const {
    y = 20,
    x = 0,
    duration = MOTION.duration.base,
    stagger = MOTION.stagger.base,
    start = MOTION.triggerStart,
    delay = 0,
    ease = MOTION.ease.entrance,
  } = options;

  return gsap.from(targets, {
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
    y,
    x,
    opacity: 0,
    duration,
    stagger,
    delay,
    ease,
    clearProps: 'transform,opacity',
  });
}

/**
 * Subtle clip-path mask reveal for images and decorative containers.
 */
export function animateClipReveal(target, trigger, options = {}) {
  const {
    fromClip = 'inset(0 100% 0 0 round 12px)',
    toClip = 'inset(0 0% 0 0 round 12px)',
    duration = MOTION.duration.slow,
    start = MOTION.triggerStart,
    ease = MOTION.ease.entrance,
  } = options;

  return gsap.fromTo(
    target,
    {
      clipPath: fromClip,
      opacity: 0.01,
    },
    {
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
      clipPath: toClip,
      opacity: 1,
      duration,
      ease,
      clearProps: 'clipPath,opacity',
    }
  );
}

/**
 * Attaches smooth GSAP hover animations to matching elements on desktop pointer devices
 * while respecting `prefers-reduced-motion: reduce` and returning a full cleanup callback.
 */
export function attachHoverMotion(scopeEl, selector, getTargetsAndProps) {
  if (!scopeEl) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reducedMotion || !finePointer) return () => {};

  const elements = Array.from(scopeEl.querySelectorAll(selector));
  const cleanups = [];

  elements.forEach((el) => {
    const config = getTargetsAndProps(el);
    if (!config) return;

    const {
      target = el,
      enter = { y: -3, duration: 0.25, ease: 'power2.out' },
      leave = { y: 0, scale: 1, x: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform' },
      childSelector,
      childEnter,
      childLeave,
      children = [],
    } = config;

    const childPairs = [];
    if (childSelector) {
      const childEl = el.querySelector(childSelector);
      if (childEl) {
        childPairs.push({ el: childEl, enter: childEnter, leave: childLeave });
      }
    }
    children.forEach((item) => {
      const childEl = item.selector ? el.querySelector(item.selector) : null;
      if (childEl) {
        childPairs.push({ el: childEl, enter: item.enter, leave: item.leave });
      }
    });

    const onEnter = () => {
      if (target) {
        gsap.to(target, { overwrite: 'auto', ...enter });
      }
      childPairs.forEach((pair) => {
        if (pair.enter) gsap.to(pair.el, { overwrite: 'auto', ...pair.enter });
      });
    };

    const onLeave = () => {
      if (target) {
        gsap.to(target, { overwrite: 'auto', ...leave });
      }
      childPairs.forEach((pair) => {
        if (pair.leave) gsap.to(pair.el, { overwrite: 'auto', ...pair.leave });
      });
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    cleanups.push(() => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
