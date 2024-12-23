import React from "react";
import questionImage from "../../assets/question.png";
import womanImage from "../../assets/bg.png";

const StartupIdeaUI = () => {
  return (
    <div className="flex flex-col  mx-20">
      {/* Heading Section */}
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold font-albert mb-5">Hey!</h1>
        <p
          className="text-3xl font-bold font-albert"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Struggling to Bring Your Startup Idea to Life?
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between lg:space-x-12">
        {/* Left Image */}
        <div className="relative mb-12 lg:mb-0">
          <img
            src={womanImage}
            alt="Woman holding a chart"
            className="w-80 lg:w-60 h-[300px] rounded-lg"
          />
        </div>

        {/* Right Section */}
        <div className="relative flex flex-col items-center">
          {/* Cards Layout */}
          <div className="grid grid-cols-2 gap-5 lg:gap-8">
            {/* Top Left */}
            <div className="relative w-[328px] h-[290px] p-6 flex flex-col justify-end">
              {/* Gradient Background */}
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                {/* Top-Left Square (Missing) */}
                <div className="bg-white rounded-br-3xl"></div>
                {/* Top-Right Square */}
                <div className="rounded-tl-3xl"></div>
                {/* Bottom-Left Square */}
                <div className=""></div>
                {/* Bottom-Right Square */}
                <div className=""></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                {/* Content over Bottom Squares */}
                <div className="col-span-2 flex flex-col justify-center items-center">
                  <h2 className="text-center uppercase font-semibold font-albert text-lg text-black mb-2">
                    Budget <br /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black text-sm">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>

            {/* Top Right */}
            <div className="relative w-[328px] h-[280px] p-6 flex flex-col justify-end">
              {/* Gradient Background */}
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                {/* Top-Left Square (Missing) */}
                <div className=""></div>
                {/* Top-Right Square */}
                <div className="bg-white rounded-bl-3xl "></div>
                {/* Bottom-Left Square */}
                <div className=""></div>
                {/* Bottom-Right Square */}
                <div className=""></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                {/* Content over Bottom Squares */}
                <div className="col-span-2 flex flex-col justify-center items-center">
                  <h2 className="text-center uppercase font-semibold font-albert text-lg text-black mb-2">
                    mvp <br /> problem
                  </h2>
                  <p className="text-center font-albert font-medium text-black text-sm">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
            {/* Bottom Left */}
            <div className="relative w-[328px] h-[280px] p-6 flex flex-col justify-end">
              {/* Gradient Background */}
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                {/* Top-Left Square (Missing) */}
                <div className="bg-white rounded-br-3xl"></div>
                {/* Top-Right Square */}
                <div className=""></div>
                {/* Bottom-Left Square */}
                <div className=""></div>
                {/* Bottom-Right Square */}
                <div className=""></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                {/* Content over Bottom Squares */}
                <div className="col-span-2 flex flex-col justify-center items-center">
                  <h2 className="text-center uppercase font-semibold font-albert text-lg text-black mb-2">
                    Budget <br /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black text-sm">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
            {/* Bottom Right */}
            <div className="relative w-[328px] h-[280px] p-6 flex flex-col justify-end">
              {/* Gradient Background */}
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                {/* Top-Left Square (Missing) */}
                <div className=""></div>
                {/* Top-Right Square */}
                <div className="bg-white rounded-bl-3xl"></div>
                {/* Bottom-Left Square */}
                <div className=""></div>
                {/* Bottom-Right Square */}
                <div className=""></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                {/* Content over Bottom Squares */}
                <div className="col-span-2 flex flex-col justify-center items-center">
                  <h2 className="text-center uppercase font-semibold font-albert text-lg text-black mb-2">
                    Budget <br /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black text-sm">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 flex ">
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="bg-blue-600 text-xl font-albert font-bold text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 "
            >
              Let’s Solve This Together—Schedule a Free Consultation
            </button>
          </div>
          {/* Question Mark */}
          <img
            src={questionImage}
            alt="Question Mark"
            className="absolute top-[25rem] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-52 h-[300px]"
          />
        </div>
      </div>
    </div>
  );
};

export default StartupIdeaUI;
