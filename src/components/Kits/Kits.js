import React from "react";
import arrowLeft from "../../assets/leftArrow.png";
import arrowRight from "../../assets/rightArrow.png";
import arrowDown from "../../assets/downArrow.png";
import pitchToProductIcon from "../../assets/pitch-to-product.png";
import mvpIcon from "../../assets/mvp-icon.png";
import rocket from "../../assets/rocket.png";
import paylaterIcon from "../../assets/paylater-icon.png";

const kitData = [
  {
    title: "Brand Kit",
    bgColor: "bg-purple-100",
    description: {
      whatItDoes:
        "Complete brand setup with logo, UI/UX design, and brand guidelines.",
      howItHelps:
        "Builds credibility with a unified brand presence that connects with your audience and strengthens brand recall.",
    },
  },
  {
    title: "Tech Kit",
    bgColor: "bg-gray-100",
    description: {
      whatItDoes:
        "Develop your app or website, delivering a functional MVP in 45-90 days.",
      howItHelps:
        "Enables rapid market entry to validate and iterate on your idea, gaining user feedback and traction fast.",
    },
  },
  {
    title: "Social Media Kit",
    bgColor: "bg-gray-100",
    description: {
      whatItDoes:
        "Optimized social profiles, content templates, and an actionable social media plan.",
      howItHelps:
        "Enhances visibility and engagement, growing a loyal audience through consistent, impactful content.",
    },
  },
];

const Kits = () => {
  return (
    <div className="mt-4 flex flex-col items-center text-center mx:20">
      {/* Main Header */}
      <div className="relative mb-16">
        <div
          className="bg-[#6927D2] py-1 px-4 flex items-center rounded-xl"
          style={{
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          <img src={rocket} alt="MVP Icon" className="w-4 h-4 mr-2" />

          <h2 className="font-medium text-white font-albert text-base max-w-3xl mx-auto">
            Your One-Stop Kit for MVP, Branding, and Social Media Success
          </h2>
        </div>

        {/* Left Arrow with MVP Icon */}
        <div className="absolute -left-[15rem] top-[4.5rem] transform -translate-y-1/2 -translate-x-8 flex">
          <div className="flex items-center">
            <div className="flex py-1 px-3 mr-2 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              <img src={mvpIcon} alt="MVP Icon" className="w-4 h-4 mr-2" />
              <span className="text-base font-albert font-medium text-white">
                MVP in 15-45 Days
              </span>
            </div>
            <img src={arrowLeft} alt="Arrow Left" className="w-[5rem]" />
          </div>
        </div>

        {/* Right Arrow with Pay Later Icon */}
        <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 translate-x-8 flex items-center">
          <img src={arrowRight} alt="Arrow Right" className="w-[5rem]" />
          <div className="flex items-center ml-2">
            <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              <img
                src={paylaterIcon}
                alt="Pay Later Icon"
                className="w-4 h-4 mr-2"
              />
              <span className="text-base font-albert font-medium text-white">
                Develop now Paylater
              </span>
            </div>
          </div>
        </div>

        {/* Down Arrow */}
        <div className="absolute left-1/2 t-[5rem] bottom-[-4.5rem] transform -translate-x-1/2">
          <img src={arrowDown} alt="Arrow Down" className="w-6" />
        </div>
      </div>

      {/* Sub-Headers */}
      <div className="flex items-center justify-center w-full mt-[1rem] mx-auto mb-7">
        <div className="flex items-center">
          <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
            <img
              src={pitchToProductIcon}
              alt="Pitch to Product Icon"
              className="w-4 h-5 mr-2"
            />
            <span className="text-base font-albert font-medium text-white">
              Pitch to Product
            </span>
          </div>
        </div>
      </div>

      {/* Kits Section */}
      <div
        style={{ filter: "drop-shadow(0px 4.5px 0px rgba(0, 0, 0, 0.20))" }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-12"
      >
        {kitData.map((kit, index) => (
          <div
            key={index}
            className={`${kit.bgColor} pb-4 pt-5 px-4  w-[238px]  text-center rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[30px]`}
          >
            <h3 className="text-2xl font-bold font-albert mb-4  mt-3">
              {kit.title}
            </h3>
            <p className="text-sm mb-6">
              <strong className="font-bold font-albert">What It Does: </strong>
              <span className="font-light">{kit.description.whatItDoes}</span>
            </p>
            <p className="text-sm">
              <strong className="font-bold font-albert">How It Helps: </strong>
              <span className="font-light">{kit.description.howItHelps}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <div className="flex items-center justify-center mb-4 space-x-8">
          <div>
            <p className="text-2xl font-bold text-black flex items-center space-x-2">
              <span className="font-bold font-albert text-2xl">4.8</span>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="27"
                  height="26"
                  viewBox="0 0 27 26"
                  fill="none"
                >
                  <path
                    d="M25.6576 9.31822L18.1522 8.63012L15.186 1.61729C14.967 1.10206 14.4687 0.769531 13.9141 0.769531C13.3594 0.769531 12.8609 1.10206 12.6433 1.61729L9.67715 8.63012L2.17054 9.31822C1.62027 9.3695 1.1543 9.74591 0.982118 10.2766C0.810927 10.8082 0.969026 11.3913 1.3852 11.7599L7.0587 16.7838L5.38587 24.2241C5.26348 24.7712 5.47375 25.3369 5.92325 25.665C6.16486 25.8423 6.44872 25.9308 6.73358 25.9308C6.97836 25.9308 7.22335 25.8651 7.44215 25.7329L13.9141 21.825L20.3848 25.7329C20.8595 26.0194 21.4564 25.9931 21.9049 25.665C22.3544 25.3369 22.5647 24.7712 22.4423 24.2241L20.7695 16.7838L26.443 11.7599C26.8589 11.3913 27.0172 10.8094 26.846 10.2766C26.6748 9.7449 26.2079 9.3685 25.6576 9.31822Z"
                    fill="#FFC947"
                  />
                </svg>
              </span>
            </p>
            <p className="font-albert font-normal text-left mt-2 text-sm">
              Rating
            </p>
          </div>
          <div className="flex flex-col items-start space-y-2">
            <div className="flex items-center space-x-4">
              <p className="text-2xl font-bold text-black font-albert">25+</p>
              <div className="flex items-center">
                <div className="relative flex">
                  <img
                    src="https://ui-avatars.com/api/?name=John+Doe&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white"
                    style={{ zIndex: 3 }}
                  />
                  <img
                    src="https://ui-avatars.com/api/?name=Jane+Boe&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white absolute left-5"
                    style={{ zIndex: 2 }}
                  />
                  <img
                    src="https://ui-avatars.com/api/?name=Smith+Lee&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white absolute left-10"
                    style={{ zIndex: 1 }}
                  />
                </div>
              </div>
            </div>
            <p className=" text-sm font-normal font-albert">
              Satisfied Start-Ups
            </p>
          </div>
        </div>
        <button
          className="bg-black rounded-lg text-white px-6 py-3 text-base font-albert font-semibold"
          style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
        >
          Count Me In — Let’s Talk
        </button>
      </div>
    </div>
  );
};

export default Kits;

{
  /* <p className="text-gray-600 text-sm">Satisfied Start-Ups</p> */
}
