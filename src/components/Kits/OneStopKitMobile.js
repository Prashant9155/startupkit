import React from "react";
import arrowLeft from "../../assets/leftArrow.png";
import arrowRight from "../../assets/rightArrow.png";
import arrowDown from "../../assets/downArrow.png";
import pitchToProductIcon from "../../assets/pitch-to-product.png";
import mvpIcon from "../../assets/mvp-icon.png";
import rocket from "../../assets/rocket.png";
import paylaterIcon from "../../assets/paylater-icon.png";
import reviewStar from "../../assets/reviewStar.png";
const OneStopKitMobile = () => {
  return (
    <div>
      {/* Main Header */}
      <div className="relative mb-16">
        <div
          className="bg-[#6927D2] py-2 px-4 mt-5 md:mt-0 flex items-center rounded-lg"
          style={{
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          <img src={rocket} alt="MVP Icon" className="w-4 h-4 mr-2" />

          <h2 className="font-medium text-white font-albert md:text-base text-[10px] max-w-3xl mx-auto">
            Your One-Stop Kit for MVP, Branding, and Social Media Success
          </h2>
        </div>

        <div className="  absolute -left-[15rem] md:top-[4.5rem] top-[2.5rem] transform md:-translate-y-1/2 translate-y-5 translate-x-[14rem] md:-translate-x-8 md:flex">
          <div className="flex items-center">
            <div className="flex py-1 px-3 mr-2 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              <img src={mvpIcon} alt="MVP Icon" className="w-4 h-4 mr-2" />
              <span className="md:text-base text-[10px] font-albert font-medium text-white">
                MVP in 15-45 Days
              </span>
            </div>
            <img
              src={arrowLeft}
              alt="Arrow Left"
              className="md:w-[5rem] w-5 -rotate-[36deg] md:rotate-0"
            />
          </div>
        </div>

        {/* Right Arrow with Pay Later Icon */}
        <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 md:translate-x-8 -translate-x-[5rem] md:flex  items-center">
          <img src={arrowRight} alt="Arrow Right" className="md:w-[5rem] w-5" />
          <div className="flex items-center ml-2">
            <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              <img
                src={paylaterIcon}
                alt="Pay Later Icon"
                className="w-4 h-4 mr-2"
              />
              <span className="md:text-base text-[10px] font-albert font-medium text-white">
                Develop now Paylater
              </span>
            </div>
          </div>
        </div>
        {/* Down Arrow */}
        <div className="absolute   md:block left-2/3 t-[5rem] bottom-[-6.6rem] transform -translate-x-1/2">
          <img src={arrowDown} alt="Arrow Down" className="md:w-6 w-5" />

          <div className="flex items-center ml-2 md:ml-0 ">
            <div className="flex py-1 px-3 items-center justify-center   border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              <img
                src={paylaterIcon}
                alt="Pay Later Icon"
                className="w-4 h-4 mr-2"
              />
              <span className="md:text-base text-[10px]  font-albert font-medium text-white">
                Pitch to Product
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneStopKitMobile;
