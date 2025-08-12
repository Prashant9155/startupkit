import React from "react";
import testimonial from "../../assets/testimonial.png";
import stuffin from "../../assets/stuffin.png";
import CenterCard from "./CenterCard";
import FirstTestimonial from "./FirstTestimonial";
import SecondTestimonial from "./SecondTestimonial";
import ThirdTestimonial from "./ThirdTestimonial";
import FourthTestimonial from "./FourthTestimonial";
import circle from "../../assets/circleYou.png";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const Testimonials = () => {

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");

  }

  return (
    <div className="" id="testimonial">
      <div className="text-[#6927D2] md:text-5xl my-8 text-xl items-center justify-center md:leading-[140%] flex  font-bold ">
        <div className="font-montserratTwo">
          Built for founders like you <br />
          loved by founders like
          <span className="relative md:top-[0rem] md:w-[12rem] w-[4rem]  md:left-[1rem] left-[0.5rem] inline-block">
            <span className="relative z-10 ml-0 md:ml-0"> you</span>
            <img
              src={circle}
              alt=""
              className="absolute inset-0 md:-top-[0.5rem] -left-[1.2rem]  top-[0rem] h-8 md:-left-[3rem] md:h-auto  object-cover"
              style={{ zIndex: -1 }}
            />
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:w-full  m-4 md:mx-0 md:px-20">
        <div className="flex flex-col   md:w-1/3 mx-2">
          <FirstTestimonial />

          <div className="flex flex-col md:w-full mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-b-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-[2rem] md:pb-9 md:pr-7 ">
            <SecondTestimonial />
          </div>
        </div>

        <div className="flex flex-col md:py-12  md:w-1/3 rounded-md  md:mx-6 bg-white">
          <CenterCard />
        </div>

        <div className="flex flex-col md:w-1/3 mx-2 md:mt-0 mt-10">
          <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-t-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-20 md:pb-9 md:pl-7 ">
            <ThirdTestimonial />
          </div>

          <div className="flex flex-col md:w-full mb-10 md:mb-0 items-start md:border md:border-r-0 md:border-b-0 border-l-[#A275DA] border-b-[#A275DA] md:pt-[2rem] md:pb-9 md:pl-7 ">
            <FourthTestimonial />
          </div>
        </div>
        <div
          styles={{
            boxShadow:
              "0px 4.5px 6px 0px var(--Miscellaneous-Floating-Tab---Text-Selected, #007AFF)",
          }}
          className="flex justify-center items-start md:hidden"
        >
          <a
                onClick={handleScheduleClick}
                href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0W7ZA0PVXZ-ro5OBAdjNWx3V6Ym5kXIToIg7mg-i77-ZTHuox1JKshJ1jyc4RzKdJGX7tSuAqy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4"
                >
            Book a Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
