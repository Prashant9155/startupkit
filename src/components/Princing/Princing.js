import React, { useEffect, useState } from "react";
import cash from "../../assets/paylater-icon.png";
// import rightArrow from "../../assets/leftA.png";
// import img from "../../assets/pricing.png";
import img from "./img.png";
import client from "../../sanityClient";
import PricingPlans from "./PricingPlans";
import PricingT from "./PrincingTable";

const Princing = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "pricingPage"][0]{
          title,
          subtitle,
          payLaterText
        }`
      )
      .then((data) => setContent(data))
      .catch(console.error);
  }, []);

  if (!content) return <p></p>;

  return (
    <div className="md:mt-52 mt-20">
      <div className="flex justify-center items-center flex-col mx-10">
        <p className="font-bold text-center text-xl font-albert md:text-4xl md:mb-4 mb-3">
          {content.title}
        </p>
        <p
          className="md:text-2xl text-sm font-albert font-bold text-center"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {content.subtitle}
        </p>
      </div>
      <div className="md:mt-10 md:flex justify-center items-center hidden relative">
        <div className="flex flex-col items-center">
          {/* <img
            src={rightArrow}
            alt="Left Arrow"
            className="absolute right-[29rem] z-10 top-[2.6rem] transform -translate-y-1/2 md:w-16 object-cover md:mb-5 md:h-full"
          /> */}

          <div className="rounded-[7.5px] w-56 border-[0.75px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA] shadow-[0px_3px_18px_rgba(0,0,0,0.25)] backdrop-blur-[6px]">
            <div className="md:flex items-center gap-2 md:pr-5 md:pl-1">
              <img src={cash} className="w-10 h-10" alt="Pay Later" />
              <p className="md:text-sm font-albert text-white font-medium">
                {content.payLaterText}
              </p>
            </div>
          </div>

          <img
            src={img}
            alt="Left Arrow"
            className="absolute md:right-[28rem] lg:right-[22vw] 2xl:right-[32vw] z-10 top-[2.6rem] transform -translate-y-1/2 md:w-[15.5rem] object-cover md:mb-5 md:h-auto"
          />
          {/* <img
            src={rightArrow}
            alt="Right Arrow"
            className="mt-4 w-16 object-cover md:mb-5 transform "
          /> */}
        </div>
      </div>
      <PricingPlans />
      <PricingT />
    </div>
  );
};

export default Princing;
