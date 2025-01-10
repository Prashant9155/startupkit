// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../../assets/logo.png";
// import mobileLogo from "../../assets/mobNav.png";

// const Navbar = () => {
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <nav className="bg-white px-0 md:px-14 md:mt-6 mt-3">
//       <div className="flex justify-between px-4 items-center">
//         {/* Logo */}
//         <div className="py-2 flex items-center">
//           <Link to="/" className="md:block hidden">
//             <img src={logo} className="h-9" alt="Desktop Logo" />
//           </Link>
//           <Link to="/" className="md:hidden flex items-center">
//             <img src={mobileLogo} className="h-9" alt="Mobile Logo" />
//           </Link>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-10  font-albert text-base text-black font-medium">
//           <li>
//             <Link to="/">About us</Link>
//           </li>
//           <li>
//             <Link to="/about">Customers</Link>
//           </li>
//           <li>
//             <Link to="/contact">Case Studies</Link>
//           </li>
//           <li>
//             <Link to="/pricing">Pricing</Link>
//           </li>
//           <li>
//             <Link to="/blogs">Blogs</Link>
//           </li>
//         </ul>

//         {/* Mobile Menu Toggle */}
//         <div className="flex items-center md:hidden">
//           <button
//             className="text-black ml-2 "
//             onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             <span className="text-2xl">{isMobileMenuOpen ? "✕" : "☰"}</span>
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="mt-4  pb-4 md:hidden bg-white shadow-lg rounded-bl-4xl px-4">
//           <ul className="space-y-6 font-albert text-base text-black font-medium">
//             <li>
//               <Link to="/" onClick={() => setMobileMenuOpen(false)}>
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
//                 Customers
//               </Link>
//             </li>
//             <li>
//               <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
//                 Case Studies
//               </Link>
//             </li>
//             <li>
//               <Link to="/pricing" onClick={() => setMobileMenuOpen(false)}>
//                 Pricing
//               </Link>
//             </li>
//             <li>
//               <Link to="/blogs" onClick={() => setMobileMenuOpen(false)}>
//                 Blogs
//               </Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import client, { urlFor } from "../../sanityClient";

const Navbar = ({ isFixed }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navData, setNavData] = useState(null);

  // Fetch navigation data from Sanity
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
        isFixed ? "fixed top-0 left-0 w-full z-50 shadow-lg" : ""
      }`}
    >
      <div className="flex justify-between px-4 items-center">
        {/* Logo */}
        <div className="py-2 flex items-center">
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
              <Link to={link.path}>{link.title}</Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center md:hidden">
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
        <div className="mt-4 pb-4 md:hidden bg-white shadow-lg rounded-bl-4xl px-4">
          <ul className="space-y-6 font-albert text-base text-black font-medium">
            {navData.links.map((link) => (
              <li key={link.title}>
                <Link to={link.path} onClick={() => setMobileMenuOpen(false)}>
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
