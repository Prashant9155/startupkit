import React, { useEffect, useState } from "react";
import logoPlaceholder from "../../assets/react.png";
import Marquee from "react-fast-marquee";
import client from "../../sanityClient";

const OurToolkit = () => {
  const [logos, setLogos] = useState([]);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  // Fetch data from Sanity
  useEffect(() => {
    client
      .fetch(
        `*[_type == "toolkit"] {
          title,
          subtitle,
          "logos": logos[].asset->url
        }[0]`
      )
      .then((data) => {
        setTitle(data?.title || "Our Tech Toolkit");
        setSubtitle(
          data?.subtitle ||
            "Our diverse toolkit lets us pick the perfect tech for your unique project."
        );
        setLogos(data?.logos || []);
      })
      .catch((error) => console.error(error));
  }, []);

  // Split logos into two groups of 4
  const firstRowLogos = logos.slice(0, 4);
  const secondRowLogos = logos.slice(4, 8);

  return (
    <div className="mx-3">
      {/* Title Section */}
      <div className="flex justify-center items-center flex-col mt-20 md:mt-0">
        <h1 className="md:mb-4 mb-3 md:text-4xl text-xl font-bold font-albert">
          {title}
        </h1>
        <h2
          className="font-bold md:text-2xl text-sm text-center font-albert md:mb-24 mb-11"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {subtitle}
        </h2>
      </div>

      {/* First Row Marquee */}
      <div className="overflow-hidden relative md:mb-16 mb-10 ">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={30} loop={0} pauseOnHover={true}>
          {firstRowLogos.length > 0 ? (
            firstRowLogos.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`Logo ${index + 1}`}
                className=" md:w-[5vw] md:h-auto w-12 h-12 md:mx-[10vw] mx-10 "
              />
            ))
          ) : (
            <img
              src={logoPlaceholder}
              alt="Placeholder"
              className="md:w-[5vw] md:h-auto h-12 w-12 md:mx-[10vw] mx-10 "
            />
          )}
        </Marquee>
      </div>

      {/* Second Row Marquee */}
      <div className="overflow-hidden relative md:mb-36 ">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee
          gradient={false}
          speed={30}
          loop={0}
          pauseOnHover={true}
          // direction="right"
        >
          {secondRowLogos.length > 0 ? (
            secondRowLogos.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`Logo ${index + 1}`}
                className=" h-12 md:h-auto w-12 md:w-[5vw]  md:mx-[10vw] mx-10 object-contain"
              />
            ))
          ) : (
            <img
              src={logoPlaceholder}
              alt="Placeholder"
              className="h-12 md:h-auto w-12 md:w-[5vw]  md:mx-[10vw] mx-10 object-contain"
            />
          )}
        </Marquee>
      </div>
    </div>
  );
};

export default OurToolkit;
