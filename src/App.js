import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import PricingPage from "./pages/Pricing/PricingPage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BlogsPage from "./pages/blogs/BlogsPage";
import ContactUsPage from "./pages/contactUs/ContactUsPage";
import ElympiadPage from "./pages/caseStudy/ElympiadPage";
import CaseStudyDetail from "./pages/caseStudy/CaseStudyDetail";
import BlogDetail from "./pages/blogs/BlogDetail";
import ScrollToTop from "./ScrollToTop";
import CaseStudyDetailPage from "./pages/blogs/CaseStudyDetailPage";
import PrivacyPolicy from "./components/privacyPolicy/PrivacyPolicy";
import TermPage from "./components/privacyPolicy/TermPage";
import Cookies from "./components/privacyPolicy/Cookies";
import Disclaimers from "./components/privacyPolicy/Disclamier";

function App() {
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // If the scroll position is more than 50px from the top, set navbar as fixed
      if (window.scrollY > 50) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div>
        <Header />
        <Navbar isFixed={isFixed} /> {/* Pass isFixed as prop to Navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/term-condition" element={<TermPage />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/disclaimer" element={<Disclaimers />} />
          <Route path="/elempyad" element={<ElympiadPage />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/case-study/:id" element={<CaseStudyDetailPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
