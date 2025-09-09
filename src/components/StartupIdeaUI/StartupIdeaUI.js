import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";
import CardOne from "./CardOne";
import CardTwo from "./CardTwo";
import CardThree from "./CardThree";
import CardFour from "./CardFour";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

const StartupIdeaUI = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "startupIdeaUI"]{
          heading,
          subheading,
          questionImage,
          bgImage,
          overlayImage,
          buttonText,
          buttonTextLink
        }`
      )
      .then((data) => setContent(data[0]))
      .catch(console.error);
  }, []);

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  if (!content) {
    return <div></div>;
  }

  return (
    <div className="flex mt-20 md:mt-0 flex-col items-center md:mx-24 mx-3">
      {/* Heading Section */}
      <div className="text-center md:mb-20 mb-8">
        <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-4 mb-2">
          {content.heading}
        </h1>
        <p
          className="md:text-2xl text-sm font-bold font-albert"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {content.subheading}
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center gap-0 md:gap-52  md:space-x-12">
        {/* Left Image with Overlay */}
        <div className="relative mb-12 lg:mb-0 mt-8 md:mt-0">
          <img
            src={urlFor(content.bgImage).url()}
            alt="Background"
            className="w-40 h-52 md:w-auto md:h-[320px] rounded-lg"
          />
          <img
            src={urlFor(content.overlayImage).url()}
            alt="Overlay"
            className="absolute md:-top-[10.6rem] -top-[4.7rem] mt-8 -left-[25px] md:-left-[3vw] md:right[25rem] w-[219px]  h-56 md:w-[600px] md:h-[424px]  rounded-lg"
          />
        </div>

        <div className="relative flex flex-col items-center">
          <div className="grid grid-cols-2 gap-x-11  gap-y-[13px]">
            <CardOne />
            <CardTwo />
            <CardThree />
            <CardFour />
          </div>

          <div className="md:mt-12 mt-12 flex md:w-full mx-10 md:mx-0">
            <a
              // href={content.buttonTextLink}
              href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleScheduleClick}
            >
              <button
                style={{
                  background:
                    "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
                }}
                className="text-[10px] md:text-base md:w-[539px] font-albert font-bold text-white py-3 md:px-6 px-3 rounded-lg"
              >
                {content.buttonText}
              </button>
            </a>
          </div>
          <img
            src={urlFor(content.questionImage).url()}
            alt="Question Mark"
            className="absolute md:top-[14rem] top-[6rem] md:left-1/2 transform md:-translate-x-[46%] md:-translate-y-[35%] md:w-40 md:h-60 w-[108px] h-[166px]"
          />
        </div>
      </div>
    </div>
  );
};

export default StartupIdeaUI;
