import React, { useState, useEffect, useRef, useCallback } from "react";
import client, { urlFor } from "../../sanityClient";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [activeSection, setActiveSection] = useState("mainPages");
  const navigate = useNavigate();
  const location = useLocation();

  // --- Fetch ---
  useEffect(() => {
    client.fetch(`*[_type == "footer"]`).then((data) => setFooterData(data?.[0] || null));
  }, []);

  // --- Mobile detection (same behavior as your original) ---
  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;

  const toggleSection = (section) => {
    setActiveSection((prev) => (prev === section ? "" : section));
  };

  // --- Smooth scroll helpers ---
  const smoothScrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }, []);

  // When navigating between pages, remember the target (path + id) and scroll when ready.
  const pendingAnchorRef = useRef(null); // { path, id }
  useEffect(() => {
    const pending = pendingAnchorRef.current;
    if (!pending) return;

    // Only try after we've arrived at the intended path
    if (location.pathname !== (pending.path || "/")) return;

    let raf;
    let attempts = 0;
    const tryScroll = () => {
      attempts += 1;
      if (smoothScrollToId(pending.id)) {
        pendingAnchorRef.current = null;
        return;
      }
      // retry for ~0.5s (30 frames) in case the section mounts a bit later
      if (attempts < 30) {
        raf = requestAnimationFrame(tryScroll);
      } else {
        pendingAnchorRef.current = null;
      }
    };
    raf = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(raf);
  }, [location.pathname, smoothScrollToId]);

  // Normalize page item to support both new schema (path + id) and legacy "link"
  const normalizePage = (page) => {
    // If old "link" exists and starts with "#", treat it as id on "/"
    const legacyId =
      typeof page?.link === "string" && page.link.startsWith("#")
        ? page.link.slice(1)
        : "";

    return {
      title: page?.title || "",
      path: page?.path || (legacyId ? "/" : page?.link) || "/",
      id: page?.id || legacyId || "",
    };
  };

  // Click handler for mainPages
  const handleMainPageClick = (e, page) => {
    const { path, id } = normalizePage(page);

    // External URLs (http/https) — let default browser navigation happen
    if (/^https?:\/\//i.test(path)) return;

    // We handle client-side navigation / scroll ourselves
    e.preventDefault();

    if (id) {
      // Need to end up at `path`, then scroll to `id`
      if (location.pathname === (path || "/")) {
        // Already on the right page; scroll now (or a quick retry)
        if (!smoothScrollToId(id)) {
          setTimeout(() => smoothScrollToId(id), 150);
        }
      } else {
        // Navigate first; after route change, effect above will scroll
        pendingAnchorRef.current = { path: path || "/", id };
        navigate(path || "/", { replace: false });
      }
    } else {
      // No id: just client-route
      if (location.pathname !== (path || "/")) {
        navigate(path || "/", { replace: false });
      } else {
        // already there—optional smooth scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  if (!footerData) return null;

  return (
    <footer className="mx-4 md:mx-12 md:mt-36 mt-10 font-albert">
      <div className="grid grid-cols-1 md:grid-cols-5">
        {/* Our Brands */}
        <div className="mb-4 md:mb-0">
          <h3 className="md:text-2xl text-base font-bold font-albert md:mb-4 mb-2 text-white">
            Our Brands
          </h3>
          <ul className="md:space-y-8 flex md:block gap-2 md:gap-0">
            {(footerData.brands || []).map((brand, index) => (
              <li key={index}>
                {brand?.logo && (
                  <img
                    src={urlFor(brand.logo).url()}
                    alt={brand?.name || "Brand"}
                    className="h-8"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Main Pages */}
        <div className="mb-4 md:mb-0">
          <div
            className={`flex justify-between items-center text-white ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-base font-bold font-albert md:mb-4 mb-2`}
            onClick={() => isMobile && toggleSection("mainPages")}
          >
            Main Pages
            {isMobile && <span className="text-xl">{activeSection === "mainPages" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "mainPages" || !isMobile) && (
            <ul className="space-y-4 md:text-base text-xs font-albert font-light text-white/40">
              {(footerData.mainPages || []).map((page, index) => {
                const { title, path, id } = normalizePage(page);

                // External link
                if (/^https?:\/\//i.test(path)) {
                  return (
                    <li key={index}>
                      <a href={path} className="hover:underline text-white/80">
                        {title}
                      </a>
                    </li>
                  );
                }

                // Internal with section id (scroll)
                if (id) {
                  return (
                    <li key={index}>
                      <a
                        href={`${path || "/"}#${id}`}
                        onClick={(e) => handleMainPageClick(e, page)}
                        className="hover:underline text-white"
                      >
                        {title}
                      </a>
                    </li>
                  );
                }

                // Internal simple route
                return (
                  <li key={index}>
                    <Link to={path || "/"} className="hover:underline text-white/80">
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Legal */}
        <div>
          <div
            className={`flex justify-between items-center text-white ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-base font-bold font-albert md:mb-4 mb-2`}
            onClick={() => isMobile && toggleSection("legal")}
          >
            Legal
            {isMobile && <span className="text-xl">{activeSection === "legal" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "legal" || !isMobile) && (
            <ul className="space-y-4 md:text-base text-xs font-albert font-light text-white/40">
              {(footerData.legalPages || []).map((page, index) => (
                <li key={index}>
                  <Link to={page?.path || "/"} className="hover:underline text-white/80">
                    {page?.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contact Us */}
        <div>
          <div
            className={`flex justify-between items-center text-white ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-base font-bold font-albert md:mb-5 mb-2 mt-3 md:mt-0`}
            onClick={() => isMobile && toggleSection("contact")}
          >
            Contact us
            {isMobile && <span className="text-xl">{activeSection === "contact" ? "-" : "+"}</span>}
          </div>
          {(activeSection === "contact" || !isMobile) && (
            <p className="md:text-base text-sm font-albert font-light text-white/80">
              {footerData.contactEmail}
            </p>
          )}
        </div>

        {/* Follow Us */}
        <div>
          <div
            className={`flex justify-between items-center text-white ${
              isMobile ? "cursor-pointer" : ""
            } md:text-2xl text-base font-bold font-albert md:mb-5 mb-2 mt-3 md:mt-0`}
          >
            Follow us
            {isMobile && <span className="text-2xl"></span>}
          </div>
          {(activeSection === "follow" || !isMobile || isMobile) && (
            <div>
              <div className="flex space-x-5 mb-11">
                {(footerData.socialLinks || []).map((social, index) => (
                  <a key={index} href={social?.link || "#"}>
                    {social?.icon && (
                      <img
                        src={urlFor(social.icon).url()}
                        className="w-6 h-6"
                        alt={social?.name || "social"}
                      />
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>


      {/* Footer Text */}
      <div className="flex justify-center items-center flex-col ">
        {footerData.footerLogo && (
          <img
            src={urlFor(footerData.footerLogo).url()}
            className="w-48 md:w-[20vw]"
            alt="Footer Logo"
          />
        )}
        <p className="text-xs md:text-base text-center font-albert font-normal text-white">
          {footerData.footerText}
        </p>
      </div>
      
      <div className="gr-bg md:mt-20 mt-4 h-[0.45px]">
      </div>
      
    </footer>
  );
};

export default Footer;
