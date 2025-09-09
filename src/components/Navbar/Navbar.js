import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import client, { urlFor } from "../../sanityClient";
import arrow from "../../asset/arrow.svg";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

function LogoImg({ src, alt, className, width, height }) {
  if (!src) return null;
  const src320 = urlFor(src).width(320).auto("format").url();
  const src480 = urlFor(src).width(480).auto("format").url();
  const src640 = urlFor(src).width(640).auto("format").url();

  return (
    <img
      src={src480}
      srcSet={`${src320} 320w, ${src480} 480w, ${src640} 640w`}
      sizes="(max-width: 768px) 160px, 192px"
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}

function NavbarInner({ isFixed = true }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [navData, setNavData] = React.useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  const pendingAnchorRef = React.useRef(null);

  const smoothScrollToId = React.useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }, []);

  React.useEffect(() => {
    if (location.pathname === "/" && pendingAnchorRef.current) {
      const id = pendingAnchorRef.current;
      let raf;
      let attempts = 0;
      const tryScroll = () => {
        attempts += 1;
        if (smoothScrollToId(id)) {
          pendingAnchorRef.current = null;
          return;
        }
        if (attempts < 4) {
          raf = requestAnimationFrame(tryScroll);
        } else {
          pendingAnchorRef.current = null;
        }
      };
      raf = requestAnimationFrame(tryScroll);
      return () => cancelAnimationFrame(raf);
    }
  }, [location.pathname, smoothScrollToId]);

  const handleScrollToSection = React.useCallback(
    (e, anchor) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (location.pathname === "/") {
        smoothScrollToId(anchor);
      } else {
        pendingAnchorRef.current = anchor;
        navigate("/", { replace: false });
      }
    },
    [location.pathname, navigate, smoothScrollToId]
  );

  React.useEffect(() => {
    let isMounted = true;
    client
      .fetch(
        `*[_type == "navbar"][0]{ logo, mobileLogo, links[]{ title, path } }`
      )
      .then((data) => {
        if (isMounted) setNavData(data || {});
      })
      .catch(() => {
        if (isMounted) setNavData({});
      });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!navData) return null;

  return (
    <>
      {/* FIXED TOP WRAPPER (Header + Navbar) */}
      <div
        className={`fixed top-0 left-0 w-full z-50 ${
          isFixed ? "" : "relative"
        }`}
      >
        {/* Header Strip */}
        <div className="gr-bg p-1 md:py-3 md:px-8 flex items-center justify-center space-x-2 text-white font-albert text-xs md:text-lg font-medium">
          <h1>Limited spots available.</h1>
          <Link
            to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
            onClick={handleScheduleClick}
            className="flex items-center ml-0"
          >
            <span className="md:hidden underline text-sm font-regular">
              Get Started Now
            </span>
            <span className="hidden md:block">
              Get started today to launch your startup !
            </span>
            <img src={arrow} alt="down-arrow" className="hidden lg:block ml-1" />
          </Link>
        </div>

        {/* Navbar */}
        <nav className="px-0 md:px-14 md:py-2 py-[1px] bg-[#000000]">
          <div className="flex justify-between px-4 py-2 items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="md:block hidden" aria-label="Go home">
                <LogoImg
                  src={navData.logo}
                  alt="Indic Lancers"
                  className="h-9 w-auto"
                  width={192}
                  height={36}
                />
              </Link>
              <Link
                to="/"
                className="md:hidden flex items-center"
                aria-label="Go home"
              >
                <LogoImg
                  src={navData.mobileLogo || navData.logo}
                  alt="Indic Lancers"
                  className="h-6 w-auto"
                />
              </Link>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-10 font-albert text-base text-white font-medium">
              {navData.links?.map((link) => {
                const title = link.title?.trim();
                if (!title) return null;

                if (title.toLowerCase() === "customers") {
                  return (
                    <li key={title}>
                      <a
                        href="#testimonial"
                        onClick={(e) =>
                          handleScrollToSection(e, "testimonial")
                        }
                        className="hover:text-purple-600"
                      >
                        {title}
                      </a>
                    </li>
                  );
                }
                if (title.toLowerCase() === "about") {
                  return (
                    <li key={title}>
                      <a
                        href="#about"
                        onClick={(e) => handleScrollToSection(e, "about")}
                        className="hover:text-purple-600"
                      >
                        {title}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={title}>
                    <NavLink
                      to={link.path || "/"}
                      className={({ isActive }) =>
                        `hover:text-purple-600 ${
                          isActive ? "text-purple-600" : ""
                        }`
                      }
                    >
                      {title}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center md:hidden">
              <button
                className="text-black"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle menu"
              >
                <span className="text-2xl text-white" aria-hidden="true">
                  {isMobileMenuOpen ? "✕" : "☰"}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="mt-4 pb-4 border rounded-bl-[24px] rounded-br-[24px] border-t-0 border-black md:hidden px-4">
              <ul className="space-y-6 font-albert text-base text-white font-medium">
                {navData.links?.map((link) => {
                  const title = link.title?.trim();
                  if (!title) return null;

                  if (title.toLowerCase() === "customers") {
                    return (
                      <li key={title}>
                        <a
                          href="#testimonial"
                          className="text-bold text-base font-albert"
                          onClick={(e) =>
                            handleScrollToSection(e, "testimonial")
                          }
                        >
                          {title}
                        </a>
                      </li>
                    );
                  }
                  if (title.toLowerCase() === "about") {
                    return (
                      <li key={title}>
                        <a
                          href="#about"
                          className="text-bold text-base font-albert"
                          onClick={(e) => handleScrollToSection(e, "about")}
                        >
                          {title}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={title}>
                      <NavLink
                        to={link.path || "/"}
                        className={({ isActive }) =>
                          `text-bold text-base font-albert ${
                            isActive ? "text-purple-600" : ""
                          }`
                        }
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {title}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}

export default NavbarInner;
