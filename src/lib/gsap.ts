import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Reveal elements smoothly on scroll while ensuring nothing gets stuck invisible below or at viewport fold. */
export function revealInView(
  targets: gsap.TweenTarget,
  triggerEl: Element | string,
  opts?: { y?: number; scale?: number; duration?: number; stagger?: number; ease?: string }
) {
  const node = typeof triggerEl === "string" ? document.querySelector(triggerEl) : triggerEl;
  const alreadyVisible =
    node !== null && node.getBoundingClientRect().top <= window.innerHeight * 0.96;

  return gsap.from(targets, {
    opacity: 0,
    y: opts?.y ?? 16,
    ...(opts?.scale !== undefined ? { scale: opts.scale } : {}),
    duration: opts?.duration ?? 0.55,
    stagger: opts?.stagger ?? 0.06,
    ease: opts?.ease ?? "power3.out",
    clearProps: "transform,opacity",
    ...(alreadyVisible
      ? {}
      : {
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 96%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        }),
  });
}

export { gsap, ScrollTrigger };
