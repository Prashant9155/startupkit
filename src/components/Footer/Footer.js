import React, { useState } from "react";
import logo1 from "../../assets/logo.png";
import logo2 from "../../assets/logoTwo.png";
import logo3 from "../../assets/logo.png";
import logo4 from "../../assets/logoTwo.png";
import li from "../../assets/ig.png";
import ig from "../../assets/ig.png";
import x from "../../assets/x.png";
import fb from "../../assets/fb.png";
import footerLogo from "../../assets/footerLogo.png";

const Footer = () => {
  const [activeSection, setActiveSection] = useState("mainPages");

  const toggleSection = (section) => {
    setActiveSection((prev) => (prev === section ? "" : section));
  };

  const isMobile = window.innerWidth < 768;

  return (
    <footer className="mx-7 md:mt-36 mt-20 mb-11">
      <div className="grid grid-cols-1 md:grid-cols-5">
        {/* Our Brands */}
        <div>
          <h3 className="md:text-2xl text-sm font-bold font-albert mb-5">
            Our Brands
          </h3>
          <ul className="md:space-y-8 hidden md:block gap-2 md:gap-0">
            <li>
              <img src={logo1} alt="Indie Learners" className=" h-8" />
            </li>
            <li>
              <img src={logo2} alt="Brand 2" className="h-8" />
            </li>
            <li>
              <img src={logo3} alt="IndieCinema" className="h-8" />
            </li>
            <li>
              <img src={logo4} alt="SICO" className="h-8" />
            </li>
          </ul>
        </div>

        {/* Main Pages */}
        <div className="mb-6 md:mb-0">
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert md:mb-5 mb-2`}
            onClick={() => isMobile && toggleSection("mainPages")}
          >
            Main Pages
            {isMobile && (
              <span>{activeSection === "mainPages" ? "-" : "+"}</span>
            )}
          </div>
          {(activeSection === "mainPages" || !isMobile) && (
            <ul className="space-y-2 md:text-base text-xs font-albert font-light">
              <li>
                <a href="#about" className="hover:underline">
                  About us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:underline">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#blogs" className="hover:underline">
                  Blogs
                </a>
              </li>
            </ul>
          )}
        </div>

        {/* Legal */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert mb-5`}
            onClick={() => isMobile && toggleSection("legal")}
          >
            Legal
            {isMobile && <span>{activeSection === "legal" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "legal" || !isMobile) && (
            <ul className="space-y-2 md:text-base text-xs font-albert font-light">
              <li>
                <a href="#privacy" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:underline">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:underline">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#disclaimer" className="hover:underline">
                  Disclaimer
                </a>
              </li>
            </ul>
          )}
        </div>

        {/* Contact Us */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert mb-5`}
            onClick={() => isMobile && toggleSection("contact")}
          >
            Contact us
            {isMobile && <span>{activeSection === "contact" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "contact" || !isMobile) && (
            <p className="md:text-base text-xs font-albert font-light">
              support@indielearners.in
            </p>
          )}
        </div>

        {/* Follow Us */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert mb-5`}
            onClick={() => isMobile && toggleSection("follow")}
          >
            Follow us
            {isMobile && <span>{activeSection === "follow" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "follow" || !isMobile) && (
            <>
              <div className="flex space-x-5 mb-11">
                <a href="#facebook">
                  <img src={fb} className="w-5 h-5" alt="Facebook" />
                </a>
                <a href="#twitter">
                  <img src={ig} className="w-5 h-5" alt="Instagram" />
                </a>
                <a href="#instagram">
                  <img src={x} className="w-5 h-5" alt="X" />
                </a>
                <a href="#linkedin">
                  <img src={fb} className="w-5 h-5" alt="LinkedIn" />
                </a>
              </div>
              <div className="hidden md:block">
                <h4 className="mb-6 text-lg font-bold font-albert">
                  Newsletter
                </h4>
                <p className="text-sm font-albert font-normal">
                  Sign up for Startupkit emails to be first to see new updates,
                  news and offers.
                </p>
                <form className="flex justify-between mt-4 bg-black py-2 px-2 rounded-md">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="bg-black w-[150px] rounded-md placeholder:text-xs placeholder:font-albert placeholder:font-medium placeholder:text-white text-white px-2 py-1 mb-2 sm:mb-0"
                  />
                  <button
                    type="submit"
                    className="bg-white flex items-center text-black py-1 px-3 rounded-md sm:w-auto text-center"
                  >
                    <span className="text-xs">Sign Up</span>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="block md:hidden">
        <h4 className="mb-6 text-lg font-bold font-albert">Newsletter</h4>
        <p className="text-sm font-albert font-normal">
          Sign up for Startupkit emails to be first to see new updates, news and
          offers.
        </p>
        <form className="flex justify-between  mt-4 bg-black py-2 px-2 rounded-md">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="bg-black w-[150px] rounded-md placeholder:text-xs placeholder:font-albert placeholder:font-medium placeholder:text-white text-white px-2 py-1 md:mb-2 sm:mb-0"
          />
          <button
            type="submit"
            className="bg-white flex items-center text-black py-1 px-3 rounded-md sm:w-auto text-center"
          >
            <span className="text-xs">Sign Up</span>
          </button>
        </form>
      </div>
      <div className="flex md:justify-center justify-start flex-col md:items-center items-start">
        <div className="mt-8 text-center flex bg-black w-40 p-1 justify-center items-center rounded text-white md:col-span-2">
          <img src={footerLogo} className="w-3 h-3 mr-1" />
          <button className="font-albert font-bold text-xs">
            Made By Indic Lancers
          </button>
        </div>
        <p className="text-xs text-center font-albert font-normal mt-3">
          Copyright &copy; Iindic Arena. Trade Marks belongs to their respective
          owners. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
