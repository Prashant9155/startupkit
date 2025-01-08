import React from "react";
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

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Place ScrollToTop inside Router */}
      <div>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/elempyad" element={<ElympiadPage />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          {/* <Route path="/case-study-detail" component={<CaseStudyDetail />} /> */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
