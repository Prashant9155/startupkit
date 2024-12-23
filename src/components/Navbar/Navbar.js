import React from "react";
import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
    <nav className="bg-white mx-20 mt-4">
      <div className=" flex justify-between items-center">
        <div className="py-4">
          <img src={logo} className="h-12" />
        </div>
        <ul className="flex space-x-14 font-albert text-xl text-black font-medium">
          <li>
            <a href="/" className="hover:text-gray-200">
              About us
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-200">
              Customers
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-200">
              Case Studies
            </a>
          </li>

          <li>
            <a href="/contact" className="hover:text-gray-200">
              Pricing
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-200">
              Blogs
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
