import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** One easing language for the whole site — long, decelerating moves read as premium. */
export const MOTION = {
  ease: "expo.out",
  easeSoft: "power3.out",
  easeInOut: "power2.inOut",
  duration: 0.72,
  durationFast: 0.45,
  stagger: 0.07,
} as const;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: MOTION.ease, duration: MOTION.duration });
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });

  // Webfonts, late images and browser chrome change layout after first paint — re-measure so
  // every trigger keeps the position it was authored for.
  const refresh = () => ScrollTrigger.refresh();
  if (document.fonts?.ready) void document.fonts.ready.then(refresh).catch(() => {});
  window.addEventListener("load", refresh, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refresh();
  });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type RevealOptions = {
  y?: number;
  scale?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  start?: string;
};

/**
 * Reveal a group as it scrolls in. Anything already above the fold animates immediately, so a
 * trigger that never fires can never leave content invisible.
 */
export function revealInView(
  targets: gsap.TweenTarget,
  triggerEl: Element | string,
  opts: RevealOptions = {}
) {
  if (prefersReducedMotion()) return;

  const node = typeof triggerEl === "string" ? document.querySelector(triggerEl) : triggerEl;
  const aboveFold = node !== null && node.getBoundingClientRect().top <= window.innerHeight * 0.92;

  return gsap.from(targets, {
    opacity: 0,
    y: opts.y ?? 20,
    ...(opts.scale !== undefined ? { scale: opts.scale } : {}),
    duration: opts.duration ?? MOTION.duration,
    delay: opts.delay ?? 0,
    stagger: opts.stagger ?? MOTION.stagger,
    ease: opts.ease ?? MOTION.ease,
    clearProps: "transform,opacity",
    ...(aboveFold
      ? {}
      : {
          scrollTrigger: {
            trigger: triggerEl,
            start: opts.start ?? "top 92%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        }),
  });
}

export { gsap, ScrollTrigger };
