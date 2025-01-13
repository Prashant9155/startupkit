import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";
import CardOne from "./CardOne";
import CardTwo from "./CardTwo";
import CardThree from "./CardThree";
import CardFour from "./CardFour";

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
          buttonText
        }`
      )
      .then((data) => setContent(data[0]))
      .catch(console.error);
  }, []);

  if (!content) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex mt-20 md:mt-0 flex-col md:mx-20 mx-3">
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
      <div className="flex flex-col lg:flex-row items-center justify-between lg:space-x-12">
        {/* Left Image with Overlay */}
        <div className="relative mb-12 lg:mb-0">
          <img
            src={urlFor(content.bgImage).url()}
            alt="Background"
            className="w-40 h-52 md:w-60 md:h-[300px] rounded-lg"
          />
          <img
            src={urlFor(content.overlayImage).url()}
            alt="Overlay"
            className="absolute top-0 left-0 w-40 h-52 md:w-60 md:h-[300px] rounded-lg"
          />
        </div>

        <div className="relative flex flex-col items-center">
          <div className="grid grid-rows-2  grid-cols-2 gap-5 lg:gap-8">
            <CardOne />
            <CardFour />
            <CardThree />
            <CardTwo />
          </div>
          <div className="md:mt-12 mt-0 flex mx-10 md:mx-0">
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="text-[10px] md:text-base font-albert font-bold text-white py-3 md:px-6 px-3 rounded-lg"
            >
              {content.buttonText}
            </button>
          </div>
          <img
            src={urlFor(content.questionImage).url()}
            alt="Question Mark"
            className="absolute md:top-[15rem] top-[7rem] md:left-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 md:w-40 md:h-60 w-[108px] h-[166px]"
          />
        </div>
      </div>
    </div>
  );
};

export default StartupIdeaUI;
