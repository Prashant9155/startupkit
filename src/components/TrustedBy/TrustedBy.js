import React from "react";
import logo1 from "../../assets/logo1.png";
import logo2 from "../../assets/logo2.png";
import logo3 from "../../assets/logo3.png";
import logo4 from "../../assets/logo4.png";
import logo5 from "../../assets/logo5.png";
import logo6 from "../../assets/logo6.png";
import logo7 from "../../assets/logo7.png";
import logo8 from "../../assets/logo8.png";
import styles from "./TrustedBy.module.css";
import Marquee from "react-fast-marquee";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
];

const TrustedBy = () => {
  return (
    <div className="bg-white mt-52 ">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-black font-albert">
          Trusted by Start-Ups big and small,{" "}
          <span className="bg-gradient-to-r from-purple-500 to-purple-500 bg-clip-text text-transparent">
            everyone.
          </span>
        </h2>
        <p className="font-albert font-medium text-xl mt-10">
          20 + satisfied Start-Ups
        </p>
      </div>
      <div className="mt-24 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-8 w-32 mx-20  object-contain"
            />
          ))}
        </Marquee>
      </div>

      <div className="mt-14 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-8 w-32 mx-20   object-contain"
            />
          ))}
        </Marquee>
      </div>

      <div className="mt-14 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-8 w-32 mx-20  object-contain"
            />
          ))}
        </Marquee>
      </div>

      <div className="text-center mt-28 mb-48">
        <button
          className="md:w-72 px-6 py-2 rounded-2xl text-2xl font-albert font-bold"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            boxShadow: "0px 6px 8px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          Get started Now →
        </button>
      </div>
    </div>
  );
};

export default TrustedBy;
