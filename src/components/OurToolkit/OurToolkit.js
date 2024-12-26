import React from "react";
import logo from "../../assets/react.png";
import logo2 from "../../assets/tailwind.png";
import logo3 from "../../assets/js.png";
import Marquee from "react-fast-marquee";

const logos = [logo, logo2, logo3, logo, logo2, logo3, logo, logo2];
const OurToolkit = () => {
  return (
    <div>
      <div className="flex justify-center items-center flex-col">
        <h1 className="mb-4 text-4xl font-bold font-albert">
          Our Tech Toolkit
        </h1>
        <h2
          className="font-bold text-2xl font-albert mb-24"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Our diverse toolkit lets us pick the perfect tech for your unique
          project.
        </h2>
      </div>
      <div className="overflow-hidden relative mb-20">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-10 w-12 w-22 mx-14  object-contain"
            />
          ))}
        </Marquee>
      </div>
      <div className="overflow-hidden relative mb-20">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-10 w-12 w-22 mx-14  object-contain"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default OurToolkit;
