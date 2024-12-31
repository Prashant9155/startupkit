import React from "react";
import plus from "../../assets/plus.png";
import call from "../../assets/call.png";

const Process = () => {
  return (
    <div className="mx-16">
      {/* Heading Section */}
      <div className="text-center mb-36">
        <p className="text-4xl font-bold mb-4">Process</p>
        <p
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          className="text-2xl font-bold"
        >
          How Indic StartupKit Works
        </p>
      </div>

      <div className="grid grid-cols-12 gap-[118px] items-start">
        {/* Left Column */}
        <div className="col-span-4">
          <p className="mb-7 text-2xl font-bold font-albert">
            How Indic StartupKit Works?
          </p>
          <p className="mb-7 font-normal text-base font-albert text-[#191919]">
            We're not just developers; we're your partners in innovation. Here's
            what sets us apart:
          </p>
          <div>
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="text-sm font-bold font-albert px-6 py-3 text-white rounded-lg"
            >
              Get 3 Months Free Tech Support
            </button>
          </div>
        </div>

        {/* Cards Section */}
        {/* <div className="col-span-6 grid grid-cols-2 gap-[118px]  ">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex flex-col items-start shadow-md bg-white w-[288px] h-80 rounded-lg p-6"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#6927D2] text-2xl font-albert text-white font-bold">
                {item}
              </div>
              <div className="text-center">
                <div className="flex justify-center">
                  <img
                    src={call}
                    alt="Book Discovery Call"
                    className="mb-4 w-32 h-32"
                  />
                </div>
                <p className="text-xl font-albert mb-4 font-bold">
                  Book A Discovery Call
                </p>
                <img src={plus} className="w-11 h-11" />
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default Process;
