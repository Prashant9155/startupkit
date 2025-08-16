import React, { useEffect, useState } from "react";
import profileOne from "../../assets/profile1.png";
import star from "../../assets/star.png";
import ProfileOne from "./ProfileOne";
import ProfileTwo from "./ProfileTwo";
import Portfolio from "./Portfolio";
import client from "../../sanityClient"; // Import Sanity client

const AboutUs = () => {
  const [aboutContent, setAboutContent] = useState(null);

  // Fetch content from Sanity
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

  if (!aboutContent) return <p></p>;

  return (
    <div className="md:mt-20 mt-20 md:mx-40 mx-7">
      {/* About Us Section */}
      <div className="text-center">
        <p className="text-4xl font-bold font-albert md:mb-3 mb-2">
          {aboutContent.title}
        </p>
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
      <div className="flex flex-col md:flex-row md:justify-between md:items-start items-center bg-white gap-4">
        {/* Left Section */}
        <div className="flex flex-col gap-6">
          <ProfileOne />
        </div>

        {/* Center Section */}
        <div className="flex-1 md:px-6 relative">
          <Portfolio />
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-6">
          <ProfileTwo />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
