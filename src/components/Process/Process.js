import React, { useEffect, useState } from "react";
import client from "../../sanityClient";

import { fbqTrackEvent } from "../../utils/fbqTrackEvent";
import CardsSection from "./CardSection";

const Process = () => {
  const [processData, setProcessData] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "processText"][0]')
      .then((data) => setProcessData(data))
      .catch((error) => console.error("Error fetching data from Sanity:", error));
  }, []);

  const handleScheduleClick = () => fbqTrackEvent("Schedule");

  if (!processData) return <div />;

  return (
    <div className="md:mx-16 mx-10 mt-7 md:mt-0">
      {/* Heading Section */}
      <div className="text-center mb-10">
        <p className="md:text-4xl text-xl font-bold md:mb-4 mb-2">
          {processData.mainHeading}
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

      {/* Content Section (same layout) */}
      <div className="flex flex-col md:flex-row items-center justify-between">
        {/* Left Column */}
        <div className="flex-1 md:max-w-[calc(100%-768px-19px)] text-center md:text-left">
          <p className="md:mb-4 mb-3 md:text-2xl text-xl font-bold font-albert">
            {processData.subHeading}
          </p>
          <p className="mb-4 font-normal md:text-base text-xs font-albert text-[#191919]">
            {processData.introText}
          </p>
          <div>
            <a
            // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="w-fit text-sm hidden md:block font-bold font-albert px-6 py-3 text-white rounded-lg"
            >
              <span
                
                
              >
                {processData.buttonText}
              </span>
            </a>
          </div>
        </div>

        {/* Cards Section */}
        <div className="md:w-[768px]">
          <CardsSection />
        </div>
      </div>
    </div>
  );
};

export default Process;
