// src/App.js
import React, { useEffect, useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";

function withChunkRetry(loader) {
  return async () => {
    try {
      return await loader();
    } catch (err) {
      const m = String(err?.message || err);
      if (/ChunkLoadError|Loading chunk \d+ failed|import\(\) failed/i.test(m)) {
        // Reload to fetch fresh index.html + manifest
        window.location.reload();
        return new Promise(() => {}); // never resolves
      }
      throw err;
    }
  };
}

// --- Route-level lazy imports (OK to split) ---
const Home                = lazy(() => import("./pages/Home"));
const PricingPage         = lazy(() => import("./pages/Pricing/PricingPage"));
const ContactUsPage       = lazy(() => import("./pages/contactUs/ContactUsPage"));
// const BlogDetail          = lazy(() => import("./pages/blogs/BlogDetail"));
// const BlogFilterPage      = lazy(() => import("./pages/blogs/BlogFilterPage"));
const CaseStudy           = lazy(() => import("./pages/caseStudy/CaseStudy"));
const CaseStudyDetailPage = lazy(withChunkRetry(() => import("./pages/caseStudy/CaseStudyDetailPage")));
const PrivacyPolicy       = lazy(() => import("./components/privacyPolicy/PrivacyPolicy"));
const TermPage            = lazy(() => import("./components/privacyPolicy/TermPage"));
const Cookies             = lazy(() => import("./components/privacyPolicy/Cookies"));
const Disclaimers         = lazy(() => import("./components/privacyPolicy/Disclamier"));

// Below-the-fold UI (lazy + deferred render)
const Footer            = lazy(() => import("./components/Footer/Footer"));
const FooterText        = lazy(() => import("./components/FooterText/FooterText"));
const BottomFixedBanner = lazy(() => import("./utils/BottomFixedBanner"));

function PageFallback() {
  // small skeleton to avoid layout shift
  return <div className="px-4 py-8 text-center text-sm text-gray-400">Loading…</div>;
}



/** Defer rendering children until it scrolls near viewport */
function DeferOnView({ children, rootMargin = "200px" }) {
  const [show, setShow] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    if (!ref.current || show) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show, rootMargin]);

  return <div ref={ref}>{show ? children : null}</div>;
}

export default function App() {
  const [isFixed, setIsFixed] = useState(false);

  // Sticky navbar threshold (cheap, passive listener)
  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Warm-up common routes after idle to speed subsequent navigation
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => {
      // trigger background prefetch; safe no-ops if already loaded
      import("./pages/Pricing/PricingPage");
      import("./pages/blogs/BlogFilterPage");
      import("./pages/caseStudy/CaseStudy");
    });
    return () => cancel(id);
  }, []);

  return (
    <Router>
      <ScrollToTop />

      {/* Above-the-fold: keep eager for best LCP */}
      <Header />
      <Navbar isFixed={isFixed} />

      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/term-condition" element={<TermPage />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/disclaimer" element={<Disclaimers />} />
          {/* <Route path="/blogs" element={<BlogFilterPage />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} /> */}
          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/case-study/:slug" element={<CaseStudyDetailPage />} />
        </Routes>

        {/* Defer heavy, non-critical UI to reduce main bundle & LCP */}
        <DeferOnView>
          <Footer />
        </DeferOnView>
        <DeferOnView>
          <FooterText />
        </DeferOnView>
        <DeferOnView rootMargin="0px">
          <BottomFixedBanner />
        </DeferOnView>
      </Suspense>
    </Router>
  );
}

