import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import PricingPage from "./pages/Pricing/PricingPage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ContactUsPage from "./pages/contactUs/ContactUsPage";
import BlogDetail from "./pages/blogs/BlogDetail";
import ScrollToTop from "./ScrollToTop";
import CaseStudyDetailPage from "./pages/caseStudy/CaseStudyDetailPage";
import PrivacyPolicy from "./components/privacyPolicy/PrivacyPolicy";
import TermPage from "./components/privacyPolicy/TermPage";
import Cookies from "./components/privacyPolicy/Cookies";
import Disclaimers from "./components/privacyPolicy/Disclamier";
import FooterText from "./components/FooterText/FooterText";
import BlogFilterPage from "./pages/blogs/BlogFilterPage";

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
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/term-condition" element={<TermPage />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/disclaimer" element={<Disclaimers />} />
        <Route path="/blogs" element={<BlogFilterPage />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/case-study" element={<CaseStudyDetailPage />} />
          <Route path="/case-study/:title" element={<CaseStudyDetailPage />} />  {/* Dynamic route for each section */}

        </Routes>
        <Footer />
        <FooterText />
      </div>
    </Router>
  );
}

export default App;
