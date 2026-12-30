import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Routes, Route, useLocation } from "react-router-dom";
import { pageMetadata, structuredData } from "./lib/metadata";
import Index from "./pages/Index";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

const App = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const metadata = pageMetadata(pathname);
    document.title = metadata.title;
    const setMeta = (selector: string, content: string) => document.querySelector(selector)?.setAttribute("content", content);
    setMeta('meta[name="description"]', metadata.description);
    setMeta('meta[name="robots"]', metadata.robots);
    setMeta('meta[property="og:title"]', metadata.title);
    setMeta('meta[property="og:description"]', metadata.description);
    setMeta('meta[property="og:url"]', metadata.canonical);
    setMeta('meta[name="twitter:title"]', metadata.title);
    setMeta('meta[name="twitter:description"]', metadata.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", metadata.canonical);
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) schema.textContent = JSON.stringify(structuredData(pathname));
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">Перейти к содержанию</a>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/legal" element={<Legal />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
    </MotionConfig>
  );
};

export default App;
