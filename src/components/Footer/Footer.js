import React, { useState, useEffect } from "react";
import client from "../../sanityClient";
import { urlFor } from "../../sanityClient"; // Import urlFor function
import { Link } from "react-router-dom";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [activeSection, setActiveSection] = useState("mainPages");

  useEffect(() => {
    // Fetch the footer content from Sanity CMS
    client.fetch(`*[_type == "footer"]`).then((data) => setFooterData(data[0]));
  }, []);

  const toggleSection = (section) => {
    setActiveSection((prev) => (prev === section ? "" : section));
  };

  const isMobile = window.innerWidth < 768;

  if (!footerData) return null;

  return (
    <footer className="mx-4 md:mx-12 md:mt-36 mt-20 mb-11">
      <div className="grid grid-cols-1 md:grid-cols-5">
        {/* Our Brands */}
        <div className="mb-8 md:mb-0">
          <h3 className="md:text-2xl text-sm font-bold font-albert md:mb-5 mb-2">
            Our Brands
          </h3>
          <ul className="md:space-y-8 flex  md:block  gap-2 md:gap-0">
            {footerData.brands.map((brand, index) => (
              <li key={index}>
                <img
                  src={urlFor(brand.logo).url()}
                  alt={brand.name}
                  className="h-8"
                />
              </li>
            ))}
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
              {footerData.mainPages.map((page, index) => (
                <li key={index}>
                  <a href={page.link} className="hover:underline">
                    {page.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Legal */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert md:mb-5 mb-2`}
            onClick={() => isMobile && toggleSection("legal")}
          >
            Legal
            {isMobile && <span>{activeSection === "legal" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "legal" || !isMobile) && (
            <ul className="space-y-2 md:text-base text-xs font-albert font-light">
              {footerData.legalPages.map((page, index) => (
                <li key={index}>
                  <Link to={page.path}>{page.title}</Link>

                  {/* <a href={page.link} className="hover:underline">
                    {page.title}
                  </a> */}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contact Us */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert md:mb-5 mb-2 mt-3 md:mt-0`}
            onClick={() => isMobile && toggleSection("contact")}
          >
            Contact us
            {isMobile && <span>{activeSection === "contact" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "contact" || !isMobile) && (
            <p className="md:text-base text-xs font-albert font-light">
              {footerData.contactEmail}
            </p>
          )}
        </div>

        {/* Follow Us */}
        <div>
          <div
            className={`flex justify-between items-center ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-sm font-bold font-albert md:mb-5 mb-2 mt-3 md:mt-0`}
            onClick={() => isMobile && toggleSection("follow")}
          >
            Follow us
            {isMobile && <span>{activeSection === "follow" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "follow" || !isMobile) && (
            <div>
              <div className="flex space-x-5 mb-11">
                {footerData.socialLinks.map((social, index) => (
                  <a key={index} href={social.link}>
                    <img
                      src={urlFor(social.icon).url()}
                      className="w-5 h-5"
                      alt={social.name}
                    />
                  </a>
                ))}
              </div>

              {/* Newsletter Section */}
              <div className="hidden md:block">
                <h1 className="mb-6 font-bold font-albert text-lg">
                  Newsletter
                </h1>
                <h4 className="mb-4 text-xs font-normal font-albert">
                  {footerData.newsletterText}
                </h4>

                <form className="flex justify-between mt-0 bg-black py-2 px-2 rounded-md">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="bg-black w-[150px] rounded-md placeholder:text-xs placeholder:font-albert placeholder:font-medium placeholder:text-white text-white px-2 py-1 mb-0 sm:mb-0"
                  />
                  <button
                    type="submit"
                    className="bg-white flex items-center text-black py-0 px-3 rounded-md sm:w-auto text-center"
                  >
                    <span className="text-xs">Sign Up</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Newsletter Section */}
      <div className="block md:hidden">
        <h4 className="mb-6 md:text-lg text-sm font-normal font-albert">
          {footerData.newsletterText}
        </h4>
        <form className="flex justify-between mt-4 bg-black py-2 px-2 rounded-md">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="bg-black w-[150px] rounded-md placeholder:text-xs placeholder:font-albert placeholder:font-medium placeholder:text-white text-white px-2 py-1  sm:mb-0"
          />
          <button
            type="submit"
            className="bg-white flex items-center text-black  px-3 rounded-md sm:w-auto text-center"
          >
            <span className="text-xs">Sign Up</span>
          </button>
        </form>
      </div>

      {/* Footer Text */}
      <div className="flex md:justify-center justify-center flex-col md:items-center items-center">
        <div>
          <img
            src={urlFor(footerData.footerLogo).url()}
            className="w-full"
            alt="Footer Logo"
          />
        </div>
        <p className="text-xs text-center font-albert font-normal">
          {footerData.footerText}
        </p>
      </div>
      <div>
        <hr
          className="md:mt-20 mt-4 h-[0.75px]"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgb(162, 117, 218) 0%, rgb(65, 65, 250) 100%)",
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;
