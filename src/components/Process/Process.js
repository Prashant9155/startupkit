import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import CardsSection from "./CardSection";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const Process = () => {
  const [processData, setProcessData] = useState(null);

  useEffect(() => {
    // Fetch process data from Sanity
    client
      .fetch('*[_type == "processText"][0]')
      .then((data) => {
        setProcessData(data);
      })
      .catch((error) => {
        console.error("Error fetching data from Sanity:", error);
      });
  }, []);

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  }

  // Render loading state if data is not available
  if (!processData) {
    return <div></div>;
  }

  return (
    <div className="md:mx-16 mx-10 mt-7 md:mt-0">
      {/* Heading Section */}
      <div className="text-center mb-10">
        <p className="md:text-4xl text-xl font-bold md:mb-4 mb-2">
          {processData.mainHeading}
          {/* Process */}
        </p>
        <p
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          className="md:text-2xl text-sm font-bold"
        >
          {processData.subHeading}
        </p>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center justify-between">
        {/* Left Column */}
        <div className="flex-1 md:max-w-[calc(100%-768px-19px)] text-center md:text-left">
          <p className="md:mb-7 mb-3 md:text-2xl text-xl font-bold font-albert">
            {processData.subHeading}
          </p>
          <p className="mb-7 font-normal md:text-base text-xs font-albert text-[#191919]">
            {processData.introText}
          </p>
          <div>
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="text-sm hidden md:block font-bold font-albert px-6 py-3 text-white rounded-lg"
            >
                 <a
                  onClick={handleScheduleClick}
                href={processData.buttonUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {processData.buttonText}
              </a>
            </button>
          </div>
        </div>

        {/* Cards Section */}
        <div className="md:w-[768px]">
         {/* <div className=" flex justify-center mt-16">
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="md:text-sm text-xs block md:hidden font-bold font-albert px-6 py-3 text-white rounded-lg"
            >
              <a
                href={processData.buttonUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {processData.buttonText}
              </a>
            </button>
          </div> */}
          <CardsSection />
        </div>
      </div>
    </div>
  );
};

export default Process;
