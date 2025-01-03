import React from "react";
import profileOne from "../../assets/profile1.png";
import profileTwo from "../../assets/profile2.png";
import star from "../../assets/star.png";
import smile from "../../assets/smile.png";

const AboutUs = () => {
  return (
    <div className="md:mt-44 mt-20 md:mx-40 mx-7">
      <div className="text-center">
        <p className="text-4xl font-bold font-albert md:mb-3 mb-2">About US</p>
        <p
          className="md:text-2xl text-sm text-center font-bold font-albert leading-7"
          style={{
            color: "transparent",
            background:
              "linear-gradient(273deg, #A275DA 22.96%, #4141FA 89.97%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          We are Design agency helping companies drive business success (since
          2016) with an <br className="hidden md:block" /> eclectic mix of
          branding, UI/UX & web experiences
        </p>
      </div>
      <div
        className="md:mt-24 mt-10 md:p-6 py-5 px-4 rounded-lg mb-4"
        style={{
          background: "linear-gradient(271deg, #A275DA 0%, #4141FA 101.99%)",
        }}
      >
        <h1 className="mb-4 text-base font-albert font-bold text-white">
          About The StartupKit
        </h1>
        <p className="md:text-sm text-xs text-white font-albert font-normal">
          Indic Lancers began as a small team with big dreams. Over the years,
          our dedication and passion have driven us to become a leader in
          digital innovation. Our journey is marked by continuous growth,
          transformative projects, and a commitment to excellence. Join us as we
          continue to push the boundaries of technology and creativity,
          delivering outstanding solutions for our clients.
        </p>
      </div>

      <div className="flex md:flex-wrap flex-col md:flex-row md:justify-between md:items-start items-center  bg-white ">
        {/* Left Section */}
        <div className="flex flex-col gap-4 ">
          {/* Profile 1 */}
          <div className="flex flex-col  gap-4 border border-[#A275DA] md:w-56 md:h-[290px] h-[434px] w-full rounded-lg">
            <div className="text-left p-3">
              <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
                Saurabh Siddhartha
              </h4>
              <p className="text-sm font-albert font-normal">Founder & CTO</p>
            </div>
            <div className="flex items-center justify-center">
              <img src={profileOne} alt="Saurabh Siddhartha" className="" />
            </div>
          </div>
          {/* Experience Badge */}
          <div
            style={{
              background:
                "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
            }}
            className="flex flex-col  gap-3 bg-blue-100 text-white p-3 rounded-lg mt-4"
          >
            <span className="text-xl">
              <img src={star} className="h-6 w-6" />
            </span>
            <div className="">
              <p className="font-bold text-base font-albert ">
                8+ year in Industry
              </p>
              <p className="text-sm font-normal font-albert">
                You're in experienced hands
              </p>
            </div>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex-1  md:px-6 relative mt-10 md:mt-0">
          <img
            src={require("../../assets/Cover.png")}
            alt="Design Portfolio"
            className="w-full md:h-[423px] rounded-lg"
          />

          <div className=" absolute top-0 left-0 w-full p-4 mb-1 bg-white bg-opacity-50 shadow-[0.985px_1.477px_0px_0px_rgba(255,255,255,0.60)_inset,_-9.132px_27.517px_33.676px_0px_rgba(81,78,120,0.18)] backdrop-blur-[6px] rounded-lg">
            <h3 className="font-bold md:text-lg text-xs font-inter text-left text-black">
              Design Portfolio
            </h3>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex md:flex-col flex-col-reverse mt-9 md:mt-0 gap-4">
          {/* Happy Clients Badge */}
          <div
            style={{
              background:
                "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
            }}
            className="flex  flex-col mt-4 md:mt-0  gap-3  text-white p-3 rounded-lg"
          >
            <span className="text-xl">
              <img src={smile} className="w-6 h-6" />
            </span>
            <div>
              <p className="font-bold text-base font-albert">
                50+ Happy Clients
              </p>
              <p className="text-sm font-normal">with 98% return rate</p>
            </div>
          </div>
          {/* Profile 2 */}
          <div className="flex flex-col  gap-4 border border-[#A275DA] md:w-56 md:h-[302px] h-[453px] w-full rounded-lg">
            <div className="text-left p-3">
              <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
                Saurabh Siddhartha
              </h4>
              <p className="text-sm font-albert font-normal">Founder & CTO</p>
            </div>
            <div className="flex items-center justify-center">
              <img src={profileTwo} alt="Saurabh Siddhartha" className="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
