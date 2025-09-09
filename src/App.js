// src/App.js
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";

// Direct imports (no lazy)
import Home from "./pages/Home";
import PricingPage from "./pages/Pricing/PricingPage";
import ContactUsPage from "./pages/contactUs/ContactUsPage";
import CaseStudy from "./pages/caseStudy/CaseStudy";
import CaseStudyDetailPage from "./pages/caseStudy/CaseStudyDetailPage";
import PrivacyPolicy from "./components/privacyPolicy/PrivacyPolicy";
import TermPage from "./components/privacyPolicy/TermPage";
import Cookies from "./components/privacyPolicy/Cookies";
import Disclaimers from "./components/privacyPolicy/Disclamier";
import Footer from "./components/Footer/Footer";
import FooterText from "./components/FooterText/FooterText";
import BottomFixedBanner from "./utils/BottomFixedBanner";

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
      <Navbar isFixed={isFixed} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/term-condition" element={<TermPage />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/disclaimer" element={<Disclaimers />} />
        <Route path="/case-study" element={<CaseStudy />} />
        <Route path="/case-study/:slug" element={<CaseStudyDetailPage />} />
      </Routes>

      {/* Always rendered (no defer/lazy) */}
      <Footer />
      <FooterText />
      {/* <BottomFixedBanner /> */}
    </Router>
  );
}
