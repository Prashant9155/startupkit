import React, { useEffect, useState } from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";
import check from "../../assets/check.png";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);
const imgUrl = (img) => urlFor(img?.asset || img)?.url() || "";

const StartUpKit = () => {
  const [kits, setKits] = useState([]);
  const [activeKit, setActiveKit] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "startupKit"]')
      .then((data) => {
        setKits(data || []);
        if (data?.length) setActiveKit(data[0]);
      })
      .catch(console.error);
  }, []);

  const handleKitClick = (kit) => setActiveKit(kit);

  if (!kits.length || !activeKit) return <div />;

  return (
    <div className="block md:mx-10 mx-3 md:mt-36 mt-20 mb-36 space-y-16">
      {/* Header */}
      <div className="text-center flex justify-center items-center flex-col">
        <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-3 mb-2">
          Indic StartUp Kit:
        </h1>
        <h2 className="md:text-2xl text-center text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
          Your Complete Solution to Launch, Brand, and Scale
        </h2>
      </div>

      {/* 3-column area: stretch items on desktop so all columns match height */}
      <div className="flex md:items-stretch justify-center gap-x-5 md:gap-y-4 gap-y-10 md:flex-nowrap items-start flex-col md:flex-row">
        {/* LEFT: Kits list (fixed width on desktop, stretches in height) */}
        <div className="flex flex-col justify-between gap-4 md:gap-0 md:w-[420px] w-full md:self-stretch">
          {kits.map((kit) => {
            const isActive = kit._id === activeKit._id;
            return (
              <div
                key={kit._id}
                onClick={() => handleKitClick(kit)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && handleKitClick(kit)
                }
                style={{
                  boxShadow: "0px 2px 8px 0px rgba(105, 39, 210, 0.70)",
                  background: isActive
                    ? "linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%)"
                    : "transparent",
                }}
                className="px-4 py-4 w-full rounded-lg text-black group cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400/60"
              >
                {kit.logo && (
                  <img
                    src={imgUrl(kit.logo)}
                    alt={`${kit.title} logo`}
                    className="w-auto h-8 mb-[11px]"
                  />
                )}

                <div className="flex items-center flex-wrap">
                  <h3
                    style={{
                      color: "transparent",
                      background:
                        "linear-gradient(273deg, #A275DA 22.96%, #4141FA 89.97%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                    className="md:text-2xl text-xl font-albert font-bold mr-1"
                  >
                    {kit.title}:
                  </h3>
                  <h3 className="md:text-lg text-sm font-medium font-albert">
                    {kit.description}
                  </h3>
                </div>

                <p className="md:text-sm text-xs font-normal mt-5 font-albert leading-[22px]">
                  {kit.details}
                </p>

                {/* --- MOBILE EXPANSION (md:hidden) --- */}
                <div
                  className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
                    isActive ? "opacity-100 max-h-[3000px] mt-4" : "opacity-0 max-h-0"
                  }`}
                >
                  {/* Offerings (active kit) */}
                  <div className="bg-[#EFF0E9] rounded-2xl w-full px-5 py-4 mb-4">
                    <h3 className="text-sm font-albert mb-4 text-[#6927D2] font-medium">
                      Our Offerings
                    </h3>
                    <ul className="space-y-3">
                      {(kit.offering || []).map((off, i) => (
                        <li key={i}>
                          <div className="flex flex-col">
                            <div className="flex space-x-3 items-center">
                              <img src={check} className="w-5 h-6" alt="check" />
                              <h4 className="text-sm font-semibold font-albert">
                                {off.title}
                              </h4>
                            </div>
                            {off.description && (
                              <p className="text-xs ml-[2rem] font-albert leading-[20px] mt-1.5">
                                {off.description}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right-side image shown inline on mobile */}
                  {kit.thirdColumnContent && (
                    <div className="w-full">
                      <img
                        src={imgUrl(kit.thirdColumnContent)}
                        alt={`${kit.title} preview`}
                        className="w-full h-auto rounded-2xl object-cover"
                      />
                    </div>
                  )}
                </div>
                {/* --- /MOBILE EXPANSION --- */}
              </div>
            );
          })}
        </div>

        {/* MIDDLE: Offerings (desktop only) — fill column height */}
        <div className="hidden md:flex md:w-[420px] w-full md:self-stretch">
          <div className="bg-[#EFF0E9] rounded-2xl px-7 py-5 flex flex-col w-full h-full">
            <h3 className="md:text-lg text-sm font-albert mb-6 text-[#6927D2] font-medium">
              Our Offerings
            </h3>
            <ul className="space-y-4">
              {(activeKit.offering || []).map((offering, index) => (
                <li key={index}>
                  <div className="flex flex-col">
                    <div className="flex space-x-3 items-center">
                      <img src={check} className="w-5 h-6" alt="check" />
                      <h4 className="md:text-lg text-sm font-semibold font-albert md:mb-2">
                        {offering.title}
                      </h4>
                    </div>
                    {offering.description && (
                      <p className="md:text-sm text-xs md:ml-[2rem] font-albert md:leading-[22px] mt-2 md:mt-0">
                        {offering.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Optional spacer to push content evenly if you want bottom padding symmetry */}
            <div className="mt-auto" />
          </div>
        </div>

        {/* RIGHT: Image (desktop only) — fill column height */}
        <div className="hidden md:flex md:w-[420px] w-full md:self-stretch">
          {activeKit.thirdColumnContent ? (
            <div className="w-full h-full rounded-2xl overflow-hidden">
              <img
                src={imgUrl(activeKit.thirdColumnContent)}
                alt={`${activeKit.title} Content`}
                className="w-full h-full object-cover"  // fill height, no stretch
              />
            </div>
          ) : (
            <div className="w-full h-full rounded-2xl bg-gray-100" />
          )}
        </div>
      </div>
    </div>
  );
};

export default StartUpKit;
