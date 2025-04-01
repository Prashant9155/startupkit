import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import client, { urlFor } from "../../sanityClient";

const Navbar = ({ isFixed }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navData, setNavData] = useState(null);
  const [activeLink, setActiveLink] = useState(null);

  const handleScrollToTestimonial = (event) => {
    event.preventDefault(); // Prevent default navigation behavior
    const testimonialSection = document.getElementById("testimonial");
    if (testimonialSection) {
      testimonialSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    client
      .fetch(
        `*[_type == "navbar"]{
          logo,
          mobileLogo,
          links[] {
            title,
            path
          }
        }[0]`
      )
      .then((data) => setNavData(data))
      .catch(console.error);
  }, []);

  if (!navData) return null; // Show nothing until data is loaded

  return (
    <nav
      className={`bg-white px-0 md:px-14 md:mt-0  navbar  ${
        isFixed ? "fixed top-0 left-0 w-full z-50 md:shadow-sm" : ""
      }`}
    >
      <div className="flex justify-between px-4 py-2 items-center">
        {/* Logo */}
        <div className=" flex items-center">
          <Link to="/" className="md:block hidden">
            <img
              src={urlFor(navData.logo).url()}
              className="h-9"
              alt="Desktop Logo"
            />
          </Link>
          <Link to="/" className="md:hidden flex items-center">
            <img
              src={urlFor(navData.mobileLogo).url()}
              className="h-9"
              alt="Mobile Logo"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 font-albert text-base text-black font-medium">
          {navData.links.map((link) => (
            <li key={link.title}>
              {link.title === "Customers" ? (
                <a href="#testimonial" onClick={handleScrollToTestimonial}>
                  {link.title}
                </a>
              ) : (
                <Link to={link.path}>{link.title}</Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center md:hidden ">
          <button
            className="text-black ml-2"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="text-2xl">{isMobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mt-4 pb-4 border rounded-bl-[24px]  rounded-br-[24px] border-t-0  border-white md:hidden rounded-bl-4xl px-4">
          <ul className="space-y-6 font-albert text-base text-black font-medium">
            {navData.links.map((link) => (
              <li key={link.title}>
                {link.title === "Customer" ? (
                  <a
                    href="#testimonial"
                    className={`text-bold text-base font-albert ${
                      activeLink === link.title ? "text-purple-600" : ""
                    }`}
                    onClick={(e) => {
                      handleScrollToTestimonial(e);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {link.title}
                  </a>
                ) : (
                  <Link
                    className={`text-bold text-base font-albert ${
                      activeLink === link.title ? "text-purple-600" : ""
                    }`}
                    to={link.path}
                    onClick={() => {
                      setActiveLink(link.title);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;