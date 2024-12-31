import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import PricingPage from "./pages/Pricing/PricingPage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BlogsPage from "./pages/blogs/BlogsPage";
import ContactUsPage from "./pages/contactUs/ContactUsPage";

function App() {
  return (
    <Router>
      <div>
        <Header />
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
        </Routes>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;
