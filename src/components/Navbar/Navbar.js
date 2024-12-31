import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="bg-white mx-14 mt-6 ">
      <div className="flex justify-between items-center">
        <div className="py-2">
          <Link to="/">
            <img src={logo} className="h-9 " alt="Logo" />
          </Link>
        </div>
        <ul className="flex space-x-10 font-albert text-base text-black font-medium">
          <li>
            <Link to="/">About us</Link>
          </li>
          <li>
            <Link to="/about">Customers</Link>
          </li>
          <li>
            <Link to="/contact" className="">
              Case Studies
            </Link>
          </li>
          <li>
            <Link to="/pricing">Pricing</Link>
          </li>
          <li>
            <Link to="/blogs">Blogs</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
