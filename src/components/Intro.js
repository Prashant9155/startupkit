import React, { useEffect, useState } from "react";
import client from "../../src/sanityClient";

const Intro = () => {
  const [introContent, setIntroContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "intro"][0]{
          title,
          description,
          highlightedText
        }`
      )
      .then((data) => setIntroContent(data))
      .catch(console.error);
  }, []);

  if (!introContent)
    return <p className="text-center py-8 text-sm">Loading...</p>;

  return (
    <div className="container mx-auto px-4  flex flex-col items-center">
      <h1 className="font-albert font-bold text-center bg-clip-text text-transparent bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA] text-3xl sm:text-4xl md:text-6xl lg:text-7xl">
        {introContent.title}
      </h1>
      <p className="mt-1 text-center font-albert font-medium text-black text-xs sm:text-sm md:text-base lg:text-xl">
        {introContent.description || "The StartUp Kit is an all-inclusive solution designed to take your startup from concept to market in a"}
        <br />
        <span className="text-[#6927D2]">
          {introContent.highlightedText || "streamlined, efficient, and cost-effective manner."}
        </span>
      </p>
    </div>
  );
};

export default Intro;
