// src/App.js
import React, { useEffect, useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route /*, Navigate*/ } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

// Eager (small, above-the-fold)
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";

// Lazy: routes & below-the-fold UI
const Home                = lazy(() => import("./pages/Home"));
const PricingPage         = lazy(() => import("./pages/Pricing/PricingPage"));
const ContactUsPage       = lazy(() => import("./pages/contactUs/ContactUsPage"));
const BlogDetail          = lazy(() => import("./pages/blogs/BlogDetail"));
const BlogFilterPage      = lazy(() => import("./pages/blogs/BlogFilterPage"));
const CaseStudy           = lazy(() => import("./pages/caseStudy/CaseStudy"));
const CaseStudyDetailPage = lazy(() => import("./pages/caseStudy/CaseStudyDetailPage"));
const PrivacyPolicy       = lazy(() => import("./components/privacyPolicy/PrivacyPolicy"));
const TermPage            = lazy(() => import("./components/privacyPolicy/TermPage"));
const Cookies             = lazy(() => import("./components/privacyPolicy/Cookies"));
const Disclaimers         = lazy(() => import("./components/privacyPolicy/Disclamier"));
const Footer              = lazy(() => import("./components/Footer/Footer"));
const FooterText          = lazy(() => import("./components/FooterText/FooterText"));
const BottomFixedBanner   = lazy(() => import("../src/utils/BottomFixedBanner")); // put your banner component in src/BottomFixedBanner.jsx

function PageFallback() {
  return (
    <div className="px-4 py-12 text-center text-sm text-gray-500">
      
    </div>
  );
}

/** Defer rendering child content until it comes into view */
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

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />

      {/* Above-the-fold UI kept eager for faster FCP */}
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
          <Route path="/blogs" element={<BlogFilterPage />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/case-study/:slug" element={<CaseStudyDetailPage />} />
          {/* Optional legacy redirect:
          <Route path="/case-study/:title" element={<Navigate to="/case-study" replace />} /> */}
        </Routes>

        {/* Defer below-the-fold UI to reduce LCP/TBT */}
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
