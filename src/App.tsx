import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Overlays } from "./components/Commerce";
import { Button, Container } from "./components/ui";
import { StoreProvider } from "./lib/store";
import { useRoute } from "./lib/router";
import { categoryBySlug, productBySlug, solutionBySlug } from "./data/catalog";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductPage from "./pages/Product";
import SolutionsPage from "./pages/Solutions";
import About from "./pages/About";
import Contact from "./pages/Contact";

const BRAND = "Athletic Trends";

function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-[80px] font-extrabold leading-none text-brand">404</p>
      <p className="mt-4 text-[22px] font-extrabold text-ink">This page took a rest day.</p>
      <p className="mt-2 text-[15px] text-muted">The page you're looking for doesn't exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/shop" variant="outline">
          Browse products
        </Button>
      </div>
    </Container>
  );
}

export default function App() {
  const route = useRoute();
  const [section, sub] = route.parts;
  const cat = route.query.get("cat");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [route.path]);

  useEffect(() => {
    let t = `${BRAND} — Outdoor Gym & Playground Equipment Manufacturer`;
    if (section === "shop") t = `${categoryBySlug(cat)?.name ?? "Shop all equipment"} | ${BRAND}`;
    if (section === "product") t = `${productBySlug(sub ?? "")?.title ?? "Product"} | ${BRAND}`;
    if (section === "solutions") t = `${solutionBySlug(sub)?.label ?? "Solutions"} | ${BRAND}`;
    if (section === "about") t = `About us | ${BRAND}`;
    if (section === "contact") t = `Contact us | ${BRAND}`;
    document.title = t;
  }, [section, sub, cat]);

  let page;
  switch (section) {
    case undefined:
      page = <Home />;
      break;
    case "shop":
      page = <Shop route={route} />;
      break;
    case "product":
      page = <ProductPage key={sub} slug={sub ?? ""} />;
      break;
    case "solutions":
      page = <SolutionsPage slug={sub} />;
      break;
    case "about":
      page = <About />;
      break;
    case "contact":
      page = <Contact />;
      break;
    default:
      page = <NotFound />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="flex min-h-screen flex-col">
          <Header route={route} />
          <main className="flex-1">{page}</main>
          <Footer />
        </div>
        <Overlays />
      </StoreProvider>
    </MotionConfig>
  );
}
