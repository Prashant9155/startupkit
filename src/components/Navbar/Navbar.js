import React from "react";
import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
    <nav className="bg-white mx-14 mt-6">
      <div className=" flex justify-between items-center">
        <div className="">
          <img src={logo} className="h-9" />
        </div>
        <ul className="flex space-x-10 font-albert text-base text-black font-medium">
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
