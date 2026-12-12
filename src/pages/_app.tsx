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

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://athletictrends.in";
const shareImage = new URL("/athletic-trends-share.jpg", siteOrigin).href;
const description = "Based in Ghaziabad, Athletic Trends Industries designs, manufactures and installs outdoor gyms, playgrounds and sports flooring for schools, parks and communities across India.";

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
    "/equipment": categoryBySlug(route.query.get("cat"))?.name ?? "Equipment catalogue",
    "/product/[slug]": productBySlug(pageProps.slug)?.title,
    "/solutions": "Solutions",
    "/solutions/[slug]": solutionBySlug(pageProps.slug)?.label,
    "/about": "About us", "/contact": "Contact us",
    "/gallery": "Gallery", "/blog": "Blog", "/blog/[slug]": postBySlug(pageProps.slug)?.title,
    "/careers": "Careers",
  };
  const title = `${titles[router.pathname] ?? "Page not found"} | Athletic Trends`;
  const shareUrl = new URL(route.path, siteOrigin).href;
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <Head>
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Athletic Trends Industries" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={shareUrl} />
          {route.path.startsWith("/product/") && <link rel="canonical" href={shareUrl} />}
          <meta property="og:image" content={shareImage} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="512" />
          <meta property="og:image:alt" content="Athletic Trends playground, outdoor gym and sports court equipment" />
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
