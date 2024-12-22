import React from "react";

const Header = () => {
  return (
    <div
      style={{
        background:
          "linear-gradient(270deg, rgba(105, 39, 210, 0.61) 0.04%, #6927D2 103.61%)",
      }}
      className="py-4 px-8 flex items-center justify-center "
    >
      <p className="text-white  font-albert text-xl font-medium leading-8 flex items-center">
        Limited spots available. Get started today to launch your startup!
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="ml-3"
        >
          <path
            d="M20 12L4.00002 12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7C15 7 20 10.6824 20 12C20 13.3176 15 17 15 17"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </p>
    </div>
  );
};

export default Header;
