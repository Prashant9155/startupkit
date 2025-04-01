import React, { useEffect, useState } from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";

const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source).url();
}

const OneStopKitMobile = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "oneStopKit"][0]{
          mainHeading,
          mvpText,
          payLaterText,
          pitchToProductText,
          icons { rocket, mvp, payLater, pitchToProduct, arrowLeft, arrowRight, arrowDown }
        }`
      )
      .then((res) => setData(res))
      .catch(console.error);
  }, []);

  if (!data) return null;

  return (
    <div className="relative flex flex-col items-center">
      {/* Main Header */}
      <div className="bg-[#6927D2] py-2 px-2 mt-5 flex items-center rounded-lg shadow-md w-full">
        {data.icons?.rocket && (
          <img
            src={urlFor(data.icons.rocket)}
            alt="Rocket Icon"
            className="w-6 h-6 mr-2"
          />
        )}
        <h2 className="font-medium text-white text-center text-[10px] sm:text-base">
          {data.mainHeading}
        </h2>
      </div>

      {/* MVP in 15-45 Days */}
      <div className="absolute left-1 top-[4rem] sm:top-[7rem] transform -translate-x-[6%] flex flex-col items-center">
        {data.icons?.arrowLeft && (
          <img
            src={urlFor(data.icons.arrowLeft)}
            alt="Arrow Left"
            className="w-10 -rotate-[16deg] mb-2"
          />
        )}
        <div className="flex items-center justify-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-[0.25rem] px-2 rounded-lg shadow-md">
          {data.icons?.mvp && (
            <img
              src={urlFor(data.icons.mvp)}
              alt="MVP Icon"
              className="w-6 h-[2rem] mr-2"
            />
          )}
          <span className="text-white text-[10px] sm:text-base font-medium">
            {data.mvpText}
          </span>
        </div>
      </div>

      {/* Develop now Paylater */}
      <div className="absolute justify-between right-1 top-[4rem] sm:top-[7rem] transform translate-x-[5%] flex flex-col items-center">
        {data.icons?.arrowRight && (
          <img
            src={urlFor(data.icons.arrowRight)}
            alt="Arrow Right"
            className="w-10 rotate-[16deg] mb-2"
          />
        )}
        <div className="flex items-center justify-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 px-2 rounded-lg shadow-md">
          {data.icons?.payLater && (
            <img
              src={urlFor(data.icons.payLater)}
              alt="Pay Later Icon"
              className="w-6 h-6 mr-[0.5rem]"
            />
          )}
          <span className="text-white text-[10px] sm:text-base font-medium">
            {data.payLaterText}
          </span>
        </div>
      </div>

      {/* Pitch to Product */}
      <div className="absolute bottom-[-8rem] sm:bottom-[-9rem] flex flex-col items-center">
        {data.icons?.arrowDown && (
          <img
            src={urlFor(data.icons.arrowDown)}
            alt="Arrow Down"
            className="w-6 mb-2"
          />
        )}
        <div className="flex items-center justify-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-[0.25rem] px-3 rounded-lg shadow-md">
          {data.icons?.pitchToProduct && (
            <img
              src={urlFor(data.icons.pitchToProduct)}
              alt="Pitch to Product Icon"
              className="w-8 h-[2rem] mr-2"
            />
          )}
          <span className="text-white text-[10px] sm:text-base font-medium">
            {data.pitchToProductText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OneStopKitMobile;
