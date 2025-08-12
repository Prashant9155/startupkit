import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import client, { urlFor } from "../../sanityClient";

const CACHE_KEY = "navbar:v1";

function readCache() {
  try { const raw = sessionStorage.getItem(CACHE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function writeCache(data) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch {}
}

function LogoImg({ src, alt, className, width, height, priority = false }) {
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
      // Above-the-fold: keep eager to help LCP
      loading={priority ? "eager" : "auto"}
      decoding="async"
      fetchpriority={priority ? "high" : "auto"}
    />
  );
}

function NavbarInner({ isFixed }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [navData, setNavData] = React.useState(() => readCache());
  const location = useLocation();

  const handleScrollToTestimonial = React.useCallback((e) => {
    e.preventDefault();
    const el = document.getElementById("testimonial");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }, []);

  React.useEffect(() => {
    if (navData) return; // already cached/loaded
    const controller = new AbortController();
    // fetch only what you need
    client
      .fetch(
        `*[_type == "navbar"][0]{
          logo, mobileLogo,
          links[]{ title, path }
        }`,
        {},
        { signal: controller.signal }
      )
      .then((data) => {
        if (data) {
          writeCache(data);
          setNavData(data);
        }
      })
      .catch(() => {})
    return () => controller.abort();
  }, [navData]);

  // Don’t render until we at least have cached data (prevents flashing)
  if (!navData) return null;

  // Resolve active state via location (no extra state)
  const isActive = (path) =>
    path && (location.pathname === path || location.pathname.startsWith(path + "/"));

  return (
    <nav
      className={`bg-white px-0 md:px-14 md:mt-0 navbar ${
        isFixed ? "fixed top-0 left-0 w-full z-50 md:shadow-sm" : ""
      }`}
      style={{ contain: "layout paint style" }} // tiny containment hint
    >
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
              priority
            />
          </Link>
          <Link to="/" className="md:hidden flex items-center" aria-label="Go home">
            <LogoImg
              src={navData.mobileLogo || navData.logo}
              alt="Indic Lancers"
              className="h-9 w-auto"
              width={160}
              height={36}
              priority
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 font-albert text-base text-black font-medium">
          {navData.links?.map((link) => {
            const title = link.title?.trim();
            if (!title) return null;

            // “Customers” uses scroll, others are routes
            if (title.toLowerCase() === "customers") {
              return (
                <li key={title}>
                  <a
                    href="#testimonial"
                    onClick={handleScrollToTestimonial}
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
                  className={`hover:text-purple-600 ${isActive(link.path) ? "text-purple-600" : ""}`}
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
            className="text-black ml-2"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            <span className="text-2xl" aria-hidden="true">
              {isMobileMenuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mt-4 pb-4 border rounded-bl-[24px] rounded-br-[24px] border-t-0 border-white md:hidden px-4">
          <ul className="space-y-6 font-albert text-base text-black font-medium">
            {navData.links?.map((link) => {
              const title = link.title?.trim();
              if (!title) return null;

              // fix: title check matches desktop (“Customers”)
              if (title.toLowerCase() === "customers") {
                return (
                  <li key={title}>
                    <a
                      href="#testimonial"
                      className="text-bold text-base font-albert"
                      onClick={handleScrollToTestimonial}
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
                    className={`text-bold text-base font-albert ${
                      isActive(link.path) ? "text-purple-600" : ""
                    }`}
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
  );
}

// Prevent unnecessary re-renders when parent updates
export default React.memo(NavbarInner);
