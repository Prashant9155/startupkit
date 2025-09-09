import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import client from "../../sanityClient";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const OurWorks = () => {
  const [workData, setWorkData] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "ourWorks"][0]{
          title, subtitle, description, buttonText, buttonLink,
          partners[]{
            name,
            logo{asset->{url}},
            hoverLogo{asset->{url}},
            stats[]{number, description},
            description,
            image{asset->{url}},
            techStack[]{name, icon{asset->{url}}}
          }
        }`
      )
      .then((data) => setWorkData(data))
      .catch((error) => console.error(error));
  }, []);

  const handelscheduleClick = () => fbqTrackEvent("Schedule");
  if (!workData) return <p></p>;
  if (!workData.partners?.length) return <p>No partners available.</p>;

  const currentPartner = workData.partners[activeTab];

  // --- Mobile slider: no arrows, autoplay on ---
  const mobileSettings = {
    dots: true,
    arrows: false,            // ⬅️ removed next/prev
    infinite: true,
    speed: 450,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,           // ⬅️ auto-slide
    autoplaySpeed: 3000,
    pauseOnHover: true,       // pause when user hovers (change to false if you want continuous)
    pauseOnDotsHover: true,
    swipe: true,
    touchMove: true,
    beforeChange: (_, next) => setActiveTab(next),
  };

  const handleTabClick = (index) => {
    setActiveTab(index);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
      sliderRef.current.slickPlay?.(); // keep autoplay going after manual jump
    }
  };

  return (
    <div className="mx-4 md:mx-[4.5rem] overflow-hidden">
      {/* Header */}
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
        <p className="md:mt-4 mt-5 md:text-xl md:pr-[26rem] 2xl:pr-[26rem] text-xs font-albert font-normal">
          {workData.description}
        </p>
        <div>
          <a
            // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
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

      {/* ===== Mobile Slider (no arrows, autoplay) ===== */}
      <div className="block md:hidden mt-9">
        <Slider ref={sliderRef} {...mobileSettings}>
          {workData.partners.map((partner, index) => (
            <div key={index} className="relative px-1">
              {/* Stats + Tech */}
              <div className="space-y-8">
                {partner.stats?.map((stat, id) => (
                  <div key={id} className="relative pl-4">
                    <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300" />
                    <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]" />
                    <h3 className="text-2xl font-medium mb-2">{stat.number}</h3>
                    <p className="text-sm font-albert font-normal">
                      {stat.description}
                    </p>
                  </div>
                ))}

                <div className="relative pl-4">
                  <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300" />
                  <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]" />
                  <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
                  <ul className="flex flex-col">
                    {partner.techStack?.map((tech, i) => (
                      <li key={i} className="flex items-center py-1 text-xs">
                        {tech.icon?.asset?.url && (
                          <img
                            src={tech.icon.asset.url}
                            alt={tech.name}
                            className="w-4 h-4 mr-2"
                            loading="lazy"
                          />
                        )}
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image card (fixed ratio, no stretch) */}
              <div className="relative mt-6 rounded-xl overflow-hidden shadow ring-1 ring-black/5">
                <div className="w-full aspect-[16/9]">
                  <img
                    src={partner.image?.asset?.url}
                    alt={partner.name || `Partner ${index}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-white text-base font-albert font-bold drop-shadow">
                    {partner.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Tap-able logo strip to jump slides (autoplay continues) */}
        <div className="mt-6 flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
          {workData.partners.map((p, i) => {
            const active = i === activeTab;
            const src =
              active ? p.hoverLogo?.asset?.url || p.logo?.asset?.url : p.logo?.asset?.url;
            // return (
            //   // <button
            //   //   key={i}
            //   //   onClick={() => handleTabClick(i)}
            //   //   className={`shrink-0 rounded-lg px-3 py-2 bg-white ring-1 ring-black/10
            //   //              ${active ? "shadow-md border border-[#A275DA]" : ""}`}
            //   //   aria-label={`Show ${p.name || `partner ${i + 1}`}`}
            //   // >
             
            //   // </button>
            // );
          })}
        </div>
      </div>

      {/* ===== Desktop (unchanged) ===== */}
      <div className="hidden md:block md:my-10">
        <div className="md:mt-12 mt-11 grid grid-cols-1 lg:grid-cols-3">
          <div className="md:pr-0 relative md:h-full md:w-full">
            {currentPartner.stats?.map((stat, index) => (
              <div key={index} className="md:ml-3 relative">
                <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300" />
                <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]" />
                <h3 className="text-2xl font-medium mb-4 pl-4">{stat.number}</h3>
                <p className="text-sm md:pb-24 font-albert font-normal pl-4">
                  {stat.description}
                </p>
              </div>
            ))}
            <div className="md:ml-3 md:mb-0 relative">
              <div className="absolute left-0 top-0 bottom-0 border-l-2 border-gray-300" />
              <div className="absolute left-0 top-0 h-8 w-[0.9px] bg-[#4141FA]" />
              <h3 className="font-bold text-xs mb-2 pl-4">Tech Stack</h3>
              <ul className="flex flex-col text-gray-700 pl-4">
                {currentPartner.techStack?.map((tech, index) => (
                  <li key={index} className="flex items-center py-1 text-xs">
                    {tech.icon?.asset?.url && (
                      <img
                        src={tech.icon.asset.url}
                        alt={tech.name}
                        className="w-4 h-4 mr-2"
                        loading="lazy"
                      />
                    )}
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-2 w-full relative group overflow-hidden">
            <img
              src={currentPartner.image?.asset?.url}
              alt={currentPartner.name || "Partner image"}
              className="md:h-full rounded-sm md:w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute bottom-4 left-4 z-20 pl-8 transition-all duration-500 ease-in-out group-hover:bottom-12">
              <p className="text-white md:text-3xl font-albert font-bold">
                {currentPartner.description}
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
                    ? partner.hoverLogo?.asset?.url || partner.logo?.asset?.url
                    : partner.logo?.asset?.url
                }
                alt="Partner Logo"
                className="md:w-[160px] object-contain transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorks;
