import React from "react";
import testimonial from "../../assets/testimonial.png";
import stuffin from "../../assets/stuffin.png";
import CenterCard from "./CenterCard";
import FirstTestimonial from "./FirstTestimonial";
import SecondTestimonial from "./SecondTestimonial";
import ThirdTestimonial from "./ThirdTestimonial";
import FourthTestimonial from "./FourthTestimonial";

const Testimonials = () => {
  return (
    <div className="">
      <div className="text-[#6927D2] md:text-5xl text-xl justify-center flex md:mb-16 mb-12 font-bold text-center">
        Built for founders like you <br /> loved by founders like you
      </div>
      <div className="flex flex-col md:flex-row justify-between m-6 md:mx-10">
        {/* Left Column with Two Cards */}
        <div className="flex flex-col w-full md:w-[386px] mx-2">
          {/* First Card */}
          <FirstTestimonial />

          {/* Second Card  */}
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-b-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pr-7 ">
            <SecondTestimonial />
          </div>
        </div>

        {/* Center Card */}
        <div className="flex flex-col   rounded-md  w-full md:w-[386px] mx-2 bg-white">
          <CenterCard />
        </div>

        {/* Right Card */}
        <div className="flex flex-col w-[386px] mx-2 md:mt-0 mt-10">
          {/* third Card */}
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-t-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pl-7 ">
            <ThirdTestimonial />
          </div>

          {/* Second Card (Duplicate of Left Card) */}
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-b-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pl-7 ">
            <FourthTestimonial />
          </div>
        </div>
        <div className="flex justify-center items-start md:hidden ">
          <button className="bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md ">
            Book a Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
