import React from "react";
import arrowLeft from "../../assets/leftArrow.png";
import arrowRight from "../../assets/rightArrow.png";
import arrowDown from "../../assets/downArrow.png";
import pitchToProductIcon from "../../assets/pitch-to-product.png";
import mvpIcon from "../../assets/mvp-icon.png";
import rocket from "../../assets/rocket.png";
import paylaterIcon from "../../assets/paylater-icon.png";

const OneStopKitMobile = () => {
  return (
    <div className="relative flex flex-col items-center">
      {/* Main Header */}
      <div className="bg-[#6927D2] py-2 px-2 mt-5 flex items-center rounded-lg justify-between shadow-md w-[350px]">
        <img src={rocket} alt="MVP Icon" className="w-6 h-6 " />
        <h2 className="font-medium text-white text-center text-[10px] sm:text-base">
          Your One-Stop Kit for MVP, Branding, and Social Media Success
        </h2>
      </div>

      {/* MVP in 15-45 Days */}
      <div className="absolute left-0 top-[4.2rem] sm:top-[7rem] transform -translate-x-[6%] flex flex-col items-center">
        <img
          src={arrowLeft}
          alt="Arrow Left"
          className="w-10 -rotate-[16deg] mb-2"
        />
        <div className="flex items-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 px-2 rounded-lg shadow-md">
          <img src={mvpIcon} alt="MVP Icon" className="w-6 h-6 mr-2" />
          <span className="text-white text-[10px] sm:text-base font-medium">
            MVP in 15-45 Days
          </span>
        </div>
      </div>

      {/* Develop now Paylater */}
      <div className="absolute justify-between right-0 top-[4.2rem] sm:top-[7rem] transform translate-x-[5%] flex flex-col items-center">
        <img
          src={arrowRight}
          alt="Arrow Right"
          className="w-10 rotate-[16deg] mb-2"
        />
        <div className="flex items-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 px-2 rounded-lg shadow-md">
          <img src={paylaterIcon} alt="Pay Later Icon" className="w-6 h-6 " />
          <span className="text-white text-[10px] sm:text-base font-medium">
            Develop now Paylater
          </span>
        </div>
      </div>

      {/* Pitch to Product */}
      <div className="absolute bottom-[-9rem] sm:bottom-[-9rem] flex flex-col items-center">
        <img src={arrowDown} alt="Arrow Down" className="w-6 mb-2" />
        <div className="flex items-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 px-2 rounded-lg shadow-md">
          <img
            src={pitchToProductIcon}
            alt="Pitch to Product Icon"
            className="w-5 h-6 mr-2"
          />
          <span className="text-white text-[10px] sm:text-base font-medium">
            Pitch to Product
          </span>
        </div>
      </div>
    </div>
  );
};

export default OneStopKitMobile;
