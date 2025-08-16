import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import client from "../../sanityClient";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const OurWorks = () => {
  const [workData, setWorkData] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null); // Add hovered state

  useEffect(() => {
    client
      .fetch(
        `*[_type == "ourWorks"][0]{
        title,
        subtitle,
        description,
        buttonText,
        buttonLink,
        partners[] {
          logo { asset->{url} },
          hoverLogo { asset->{url} },  // Add hoverLogo field
          stats,
          description,
          image { asset->{url} },
          techStack[] {
            name,
            icon { asset->{url} }
          }
        }
      }`
      )
      .then((data) => setWorkData(data))
      .catch((error) => console.error(error));
  }, []);

  const handelscheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  if (!workData) return <p></p>;
  if (!workData.partners || workData.partners.length === 0)
    return <p>No partners available.</p>;

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    // autoplay: true,
    autoplaySpeed: 3000,
  };

  const currentPartner = workData.partners[activeTab];

  return (
    <div className="mx-4 md:mx-[4.5rem] overflow-hidden">
      <div className="w-full mx-auto">
        <h1 className="md:text-4xl text-xl font-bold text-black font-albert">
          {workData.title}
        </h1>
        <h2
          className="md:text-xl text-sm font-bold font-albert md:mt-3 mt-2"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {workData.subtitle}
        </h2>
        <p className="md:mt-4  mt-5 md:text-xl md:pr-[26rem] 2xl:pr-[26rem] text-xs font-albert font-normal">
          {workData.description}
        </p>
        <div>
          <a
            href={workData.buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handelscheduleClick}
          >
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="md:mt-8 mt-5 py-3 md:w-60 px-3 md:text-sm text-xs font-bold font-albert text-white rounded-lg"
            >
              {workData.buttonText}
            </button>
          </a>
        </div>
      </div>

      <div className="block md:hidden mt-9">
        <Slider {...sliderSettings}>
          {workData.partners.map((partner, index) => (
            <div key={index} className="relative pl-3">
              {/* <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300"></div>
              <div className="absolute left-0 top-0 md:h-8 h-8 w-[0.9px] bg-[#4141FA]"></div> */}
              <div className="space-y-10 ">
                {partner.stats.map((stat, id) => (
                  <div key={id} className="relative pl-4">
                    <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300"></div>
                    <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]"></div>
                    <div key={index}>
                      <h3 className="text-2xl font-medium md:mb-4 mb-2">
                        {stat.number}
                      </h3>
                      <p className="text-sm font-albert font-normal">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="relative pl-4">
                  <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300"></div>
                  <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]"></div>
                  <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
                  <ul className="flex flex-col ">
                    {partner.techStack.map((tech, index) => (
                      <li
                        key={index}
                        className="flex items-center py-1 md:px-3 text-xs"
                      >
                        {tech.icon && (
                          <img
                            src={tech.icon.asset.url}
                            alt={tech.name}
                            className="w-4 h-4 mr-2"
                          />
                        )}
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative h-56 w-full mt-9">
                <img
                  src={partner.image.asset.url}
                  alt={`Partner ${index}`}
                  className="h-full w-full rounded-md "
                />
                {/* <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.10)] to-[rgba(105,39,210,0.60)] rounded-md"></div> */}
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-left text-base font-albert font-bold text-white px-4">
                <p>{partner.description}</p>
                <p className="text-sm font-medium font-albert">Read more</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="hidden md:block md:my-10">
        <div className="md:mt-12 mt-11 grid grid-cols-1 lg:grid-cols-3">
          <div className=" md:pr-0 relative md:h-full md:w-full">
            {currentPartner.stats.map((stat, index) => (
              <div key={index} className="md:ml-3 relative">
                <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300"></div>
                <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]"></div>
                <h3 className="text-2xl font-medium mb-4 pl-4">
                  {stat.number}
                </h3>
                <p className="text-sm md:pb-24 font-albert font-normal pl-4">
                  {stat.description}
                </p>
              </div>
            ))}
            <div className="md:ml-3 md:mb-0 relative">
              <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300"></div>
              <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]"></div>
              <h3 className="font-bold text-xs mb-2 pl-4">Tech Stack</h3>
              <ul className="flex flex-col text-gray-700 pl-4">
                {currentPartner.techStack.map((tech, index) => (
                  <li key={index} className="flex items-center py-1  text-xs">
                    {tech.icon && (
                      <img
                        src={tech.icon.asset.url}
                        alt={tech.name}
                        className="w-4 h-4 mr-2"
                      />
                    )}
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-2 w-full  relative group  overflow-hidden">
            {/* <div className="absolute inset-0 bg-gradient-to-t from-purple-700/60  to-black/10 z-10 rounded-md"></div> */}
            <img
              src={currentPartner.image.asset.url}
              alt={`Partner ${currentPartner.name}`}
              className="md:h-full rounded-sm md:w-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute bottom-4 left-4 z-20 pl-8 transition-all duration-500 ease-in-out group-hover:bottom-12">
              <p className="text-white md:text-3xl  font-albert font-bold">
                {currentPartner.description}
              </p>
              <p className="text-white opacity-0 group-hover:opacity-100">
                Read More ›
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 mb-36 flex justify-between items-center">
          {workData.partners.map((partner, index) => (
            <div
              key={index}
              onClick={() => handleTabClick(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`cursor-pointer flex flex-col items-center ${
                activeTab === index ? "text-[#03736D]" : ""
              }`}
            >
              <hr
                className={`w-full border-t-1 h-[0.5px] mb-10 ${
                  activeTab === index ? "border-[#A275DA]" : "border-gray-400"
                }`}
              />
              <img
                src={
                  activeTab === index || hoveredIndex === index
                    ? partner.hoverLogo.asset.url
                    : partner.logo.asset.url
                }
                alt="Partner Logo"
                className={`md:w-[160px] object-fit transition duration-300
                   ${
                     activeTab !== index && hoveredIndex !== index
                       ? "opacity-100"
                       : "opacity-100"
                   }
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorks;
