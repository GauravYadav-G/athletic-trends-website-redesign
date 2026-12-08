import { useEffect, useRef } from "react";
import Router from "next/router";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

export function useSmoothScroll(overlayOpen: boolean) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(any-pointer: fine)").matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.1,
      wheelMultiplier: 1,
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

    // Lenis owns the scroll position; ScrollTrigger reads it from the same frame.
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let rafRefresh = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(rafRefresh);
      rafRefresh = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleRefresh) : null;
    resizeObserver?.observe(document.body);
    window.addEventListener("load", scheduleRefresh);

    return () => {
      cancelAnimationFrame(rafRefresh);
      resizeObserver?.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Route changes mount a new page tree; re-measure triggers for touch devices too, where the
  // Lenis effect above never runs.
  useEffect(() => {
    const onRouteStart = (url: string) => {
      if (url.split("?")[0] !== Router.asPath.split("?")[0]) {
        lenisRef.current?.scrollTo(0, { immediate: true });
      }
    };
    let refreshTimer = 0;
    const onRouteDone = () => {
      ScrollTrigger.refresh();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    };

    Router.events.on("routeChangeStart", onRouteStart);
    Router.events.on("routeChangeComplete", onRouteDone);
    return () => {
      window.clearTimeout(refreshTimer);
      Router.events.off("routeChangeStart", onRouteStart);
      Router.events.off("routeChangeComplete", onRouteDone);
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (overlayOpen) lenis.stop();
    else lenis.start();
  }, [overlayOpen]);
}
