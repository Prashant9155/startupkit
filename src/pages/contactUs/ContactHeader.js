import React from "react";
import facebookIcon from "../../assets/fb.png"; // Update paths as needed
import instagramIcon from "../../assets/ig.png";
import twitterIcon from "../../assets/x.png";

const ContactHeader = () => {
  return (
    <section className="flex justify-between items-center px-8 py-16  bg-white">
      <div>
        <h4 className="font-inter font-normal  text-lg mb-6">Get Started</h4>
        <h1 className="text-black font-bold text-6xl font-albert lg:text-5xl leading-[65px]">
          Get in touch with us.
          <br />
          We're here to assist you.
        </h1>
      </div>

      {/* Right Social Icons */}
      <div className="flex flex-col space-y-4">
        <a
          href="#facebook"
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
        >
          <img src={facebookIcon} alt="Facebook" className="w-4 h-4" />
        </a>
        <a
          href="#instagram"
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
        >
          <img src={instagramIcon} alt="Instagram" className="w-4 h-4" />
        </a>
        <a
          href="#twitter"
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
        >
          <img src={twitterIcon} alt="Twitter" className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default ContactHeader;
