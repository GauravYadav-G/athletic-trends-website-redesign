import { useEffect } from "react";
import type { AppProps } from "next/app";
import Head from "next/head";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Overlays } from "../components/Commerce";
import { StoreProvider, useDrawerState, useQuickState } from "../lib/store";
import { useRoute } from "../lib/router";
import { useSmoothScroll } from "../lib/useSmoothScroll";
import { categoryBySlug, productBySlug, solutionBySlug } from "../data/catalog";
import { postBySlug } from "../data/blog";
import "lenis/dist/lenis.css";
import "../index.css";

function SmoothScrollController() {
  const [drawer] = useDrawerState();
  const [quick] = useQuickState();
  useSmoothScroll(drawer || quick !== null);
  return null;
}

export default function App({ Component, pageProps, router }: AppProps) {
  const route = useRoute();
  useEffect(() => {
    const legacy = window.location.hash;
    if (window.location.pathname === "/" && /^#\/(?!\/)/.test(legacy)) {
      void router.replace(legacy.slice(1));
    }
  }, [router]);

  const titles: Record<string, string | undefined> = {
    "/": "Outdoor Gym & Playground Equipment Manufacturer",
    "/equipment": categoryBySlug(route.query.get("cat"))?.name ?? "Shop all equipment",
    "/product/[slug]": productBySlug(pageProps.slug)?.title,
    "/solutions": "Solutions",
    "/solutions/[slug]": solutionBySlug(pageProps.slug)?.label,
    "/about": "About us", "/contact": "Contact us",
    "/gallery": "Gallery", "/blog": "Blog", "/blog/[slug]": postBySlug(pageProps.slug)?.title,
    "/careers": "Careers",
  };
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Head>
          <title>{`${titles[router.pathname] ?? "Page not found"} | Athletic Trends`}</title>
          <meta name="description" content="Athletic Trends Industries, Ghaziabad — manufacturer of outdoor gym equipment, playground equipment and flooring for parks, schools and communities across India." />
          <meta name="theme-color" content="#f7f3eb" />
        </Head>
        <StoreProvider>
          <SmoothScrollController />
          <div className="flex min-h-screen flex-col">
            <Header route={route} />
            <main key={route.path} className="page-enter flex-1"><Component {...pageProps} /></main>
            <Footer />
          </div>
          <Overlays />
        </StoreProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
