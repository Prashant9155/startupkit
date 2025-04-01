import React, { useState, useEffect } from "react";
import sanityClient from "@sanity/client";
import check from "../../assets/check.png";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}
const StartUpKit = () => {
  const [kits, setKits] = useState([]);
  const [activeKit, setActiveKit] = useState(null);

  useEffect(() => {
    // Fetching data from Sanity
    client
      .fetch('*[_type == "startupKit"]')
      .then((data) => {
        setKits(data);
        setActiveKit(data[0]); // Set the first kit as active
      })
      .catch(console.error);
  }, []);

  const handleKitClick = (kit) => {
    setActiveKit(kit);
  };

  if (!kits.length || !activeKit) return <div></div>;

  return (
    <div className=" block md:mx-10 mx-3 md:mt-36 mt-20 mb-36 space-y-16 ">
      <div className="text-center flex justify-center items-center flex-col">
        <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-3 mb-2">
          Indic StartUp Kit:
        </h1>
        <h2 className="md:text-2xl text-center text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
          Your Complete Solution to Launch, Brand, and Scale
        </h2>
      </div>
      <div className="flex  justify-center gap-x-5 md:gap-y-4 gap-y-10 md:flex-nowrap item-center flex-col md:flex-row">
        {/* Kits List */}
        <div className="space-y-6 flex flex-col ">
          {kits.map((kit, index) => (
            <div
              key={index}
              onClick={() => handleKitClick(kit)}
              style={{
                boxShadow: "0px 2px 8px 0px rgba(105, 39, 210, 0.70)",
                background:
                  kit._id === activeKit._id
                    ? "linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%)"
                    : "transparent",
              }}
              className={`px-4 py-4 md:w-[420px] w-full rounded-lg text-black group cursor-pointer transition-all duration-300`}
            >
              <img
                src={urlFor(kit.logo).url()}
                className="w-auto h-8 mb-[11px]"
              />
              <div className="flex items-center">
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
            </div>
          ))}
        </div>

        {/* Offerings Section */}
        <div className="bg-[#EFF0E9]  rounded-2xl md:w-[420px] w-full px-7 py-5 ">
          <h3 className="md:text-lg text-sm font-albert mb-6 text-[#6927D2] font-medium">
            Our Offerings
          </h3>
          <ul className="space-y-4">
            {activeKit.offering.map((offering, index) => (
              <li key={index}>
                <div className="flex flex-col">
                  <div className="flex space-x-3 items-center">
                    <img src={check} className="w-5 h-6" />
                    <h4 className="md:text-lg text-sm font-semibold font-albert md:mb-2">
                      {offering.title}
                    </h4>
                  </div>
                  <p className="md:text-sm text-xs md:ml-[2rem] font-albert md:leading-[22px] mt-2 md:mt-0">
                    {offering.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Third Column Image */}
        <div className="md:w-[420px]  w-full">
          {activeKit.thirdColumnContent && (
            <img
              src={urlFor(activeKit.thirdColumnContent.asset).url()}
              alt={`${activeKit.title} Content`}
              className="md:h-[630px] w-full object-fill "
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StartUpKit;
