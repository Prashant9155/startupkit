import React from "react";
import Marquee from "react-fast-marquee";
import feature1 from "../../assets/feature1.png";
import feature2 from "../../assets/feature2.png";
import feature3 from "../../assets/feature3.png";
import feature4 from "../../assets/feature1.png";

const logos = [feature1, feature2, feature3, feature4, feature2];

const Featured = () => {
  return (
    <div className="relative">
      <div>
        <p
          className="font-bold font-albert text-2xl text-center"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          FEATURED IN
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
              className="h-8 w-32 mx-20 mb-24 object-contain"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Featured;
