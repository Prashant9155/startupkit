// src/components/TrustedBrands.jsx
import Marquee from "react-fast-marquee";

import elympiad from "../../asset/trustedBrands/img1.svg";
import baasthan from "../../asset/trustedBrands/img2.svg";
import namasvi from "../../asset/trustedBrands/img3.svg";
import solidwealth from "../../asset/trustedBrands/img4.svg";
import maideaze from "../../asset/trustedBrands/img5.svg";

export default function TrustedBrands() {
  return (
    <div className="md:mt-5 mt-10 overflow-hidden relative">
            {/* Trusted Tagline */}
      <p className="my-1 md:my-4 mb-2 md:mb-4 text-white/90 text-sm md:text-lg font-medium text-center font-poppins ">
        Trusted By Leading Startups
      </p>
      <div className="absolute top-0 left-0 h-full md:w-60 lg:w-[40vw] w-5 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 h-full md:w-60 lg:w-[40vw] w-5 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
      <Marquee
        gradient={true}
        gradientColor={[0, 0, 0]} // black background
        gradientWidth={200} // gradient fade width
        speed={50}
        pauseOnHover={true}
        direction="left"
        className="flex items-center"
      >
        {/* Logos */}
         <div className="flex items-center mx-6 lg:mx-16">
          <img src={solidwealth} alt="Solid Wealth" className="h-10 w-20 md:w-auto" />
        </div>
        <div className="flex items-center mx-6 lg:mx-16">
          <img src={elympiad} alt="Elympiad" className="h-10 w-20 md:w-auto" />
        </div>
        <div className="flex items-center mx-6 lg:mx-16">
          <img src={baasthan} alt="Baasthan" className="h-10 w-20 md:w-auto" />
        </div>
        <div className="flex items-center mx-6 lg:mx-16">
          <img src={namasvi} alt="Namasvi" className="h-10 w-20 md:w-auto" />
        </div>
       
        <div className="flex items-center mx-6 lg:mx-16">
          <img src={maideaze} alt="Maideaze" className="h-10 w-20 md:w-auto" />
        </div>
      </Marquee>
    </div>
  );
}
