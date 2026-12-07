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
      lerp: 0.12,
      wheelMultiplier: 1,
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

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

    let lastPath = Router.asPath.split("?")[0];
    const onRouteStart = (url: string) => {
      const nextPath = url.split("?")[0];
      if (nextPath !== lastPath) {
        lenis.scrollTo(0, { immediate: true });
        lastPath = nextPath;
      }
    };
    const onRouteDone = () => {
      scheduleRefresh();
      setTimeout(scheduleRefresh, 140);
    };

    Router.events.on("routeChangeStart", onRouteStart);
    Router.events.on("routeChangeComplete", onRouteDone);

    return () => {
      cancelAnimationFrame(rafRefresh);
      resizeObserver?.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      Router.events.off("routeChangeStart", onRouteStart);
      Router.events.off("routeChangeComplete", onRouteDone);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (overlayOpen) lenis.stop();
    else lenis.start();
  }, [overlayOpen]);
}
