import React, { useEffect, useState } from "react";
import ProfileOne from "./ProfileOne";
import ProfileTwo from "./ProfileTwo";
import Portfolio from "./Portfolio";
import client from "../../sanityClient";

const AboutUs = () => {
  const [aboutContent, setAboutContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "aboutUsHeader"]{
          title,
          description,
          aboutTheStartupKitTitle,
          aboutTheStartupKitDescription
        }[0]`
      )
      .then((data) => setAboutContent(data))
      .catch((err) => console.error(err));
  }, []);

  if (!aboutContent) return <p>Loading...</p>;

  return (
    <div className="md:mt-20 mt-10 md:mx-40 mx-7">
      {/* About Us Section */}
      <div className="text-center">
        <p className="text-4xl font-bold font-albert md:mb-3 mb-3">
          {aboutContent.title}
        </p>
        <p
          className="md:text-2xl text-sm text-center font-bold font-albert md:leading-7"
          style={{
            color: "transparent",
            background:
              "linear-gradient(273deg, #A275DA 22.96%, #4141FA 89.97%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {aboutContent.description}
        </p>
      </div>

      {/* About The StartupKit Section */}
      <div
        className="md:mt-24 mt-10 md:p-6 py-5 px-4 rounded-lg mb-4"
        style={{
          background: "linear-gradient(271deg, #A275DA 0%, #4141FA 101.99%)",
        }}
      >
        <h1 className="mb-4 text-base font-albert font-bold text-white">
          {aboutContent.aboutTheStartupKitTitle}
        </h1>
        <p className="md:text-sm text-xs text-white font-albert font-normal">
          {aboutContent.aboutTheStartupKitDescription}
        </p>
      </div>

      {/* Profile and Portfolio Sections */}
      <div className="flex md:flex-wrap flex-wrap flex-col md:flex-row md:justify-between md:items-start bg-white">
        <div className="flex flex-col gap-4">
          <ProfileOne />
        </div>

        {/* Center Section */}
        <div className="flex-1 md:px-6 relative mt-10 md:mt-0">
          <Portfolio />
        </div>

        {/* Right Section */}
        <div className="flex md:flex-col flex-col-reverse mt-9 md:mt-0 gap-4">
          <ProfileTwo />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
