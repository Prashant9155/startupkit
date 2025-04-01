import React, { useEffect, useState } from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";

const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source).url();
}

const OneStopKit = () => {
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
    <div>
      {/* Main Header */}
      <div className="relative mb-12">
        <div
          className="bg-[#6927D2] py-2 px-4 mt-10 md:mt-0 flex items-center rounded-lg"
          style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
        >
          {data.icons?.rocket && (
            <img
              src={urlFor(data.icons.rocket)}
              alt="Rocket Icon"
              className="w-4 h-4 object-cover mr-2"
            />
          )}
          <h2 className="font-medium text-white font-albert md:text-base text-[10px] max-w-3xl mx-auto">
            {data.mainHeading}
          </h2>
        </div>

        {/* MVP Section */}
        <div className="hidden absolute -left-[15rem] top-[4.5rem] transform md:-translate-y-1/2 translate-y-5 translate-x-20 md:-translate-x-8 md:flex">
          <div className="flex items-center">
            <div className="flex py-1 pr-6 pl-2 mr-2 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              {data.icons?.mvp && (
                <img
                  src={urlFor(data.icons.mvp)}
                  alt="MVP Icon"
                  className="w-5 object-cover h-9 mr-2"
                />
              )}
              <span className="text-base font-albert font-medium text-white">
                {data.mvpText}
              </span>
            </div>
            {data.icons?.arrowLeft && (
              <img
                src={urlFor(data.icons.arrowLeft)}
                alt="Arrow Left"
                className="w-[5rem] -rotate-[36deg] md:rotate-0"
              />
            )}
          </div>
        </div>

        {/* Pay Later Section */}
        <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 translate-x-8 md:flex hidden items-center">
          {data.icons?.arrowRight && (
            <img
              src={urlFor(data.icons.arrowRight)}
              alt="Arrow Right"
              className="w-[5rem]"
            />
          )}
          <div className="flex items-center ml-2">
            <div className="flex py-1 pr-6 pl-2 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
              {data.icons?.payLater && (
                <img
                  src={urlFor(data.icons.payLater)}
                  alt="Pay Later Icon"
                  className="w-10 h-10 mr-2"
                />
              )}
              <span className="text-base font-albert font-medium text-white">
                {data.payLaterText}
              </span>
            </div>
          </div>
        </div>

        {/* Pitch to Product Section */}
        <div className="absolute bottom-[-4rem] left-[12rem] sm:bottom-[-7.75rem] flex flex-col items-center">
          {data.icons?.arrowDown && (
            <img
              src={urlFor(data.icons.arrowDown)}
              alt="Arrow Down"
              className="w-6 mb-2"
            />
          )}
          <div className="flex items-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 pl-2 pr-6 rounded-lg shadow-md">
            {data.icons?.pitchToProduct && (
              <img
                src={urlFor(data.icons.pitchToProduct)}
                alt="Pitch to Product Icon"
                className="w-8 h-8 mr-2"
              />
            )}
            <span className="text-white text-[10px] sm:text-base font-medium">
              {data.pitchToProductText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneStopKit;







// import React from "react";
// import arrowLeft from "../../assets/leftArrow.png";
// import arrowRight from "../../assets/rightArrow.png";
// import arrowDown from "../../assets/downArrow.png";
// import pitchToProductIcon from "../../assets/pitch-to-product.png";
// import mvpIcon from "../../assets/mvp-icon.png";
// import rocket from "../../assets/rocket.png";
// import paylaterIcon from "../../assets/paylater-icon.png";
// import reviewStar from "../../assets/reviewStar.png";
// const OneStopKit = () => {
//   return (
//     <div>
//       {/* Main Header */}
//       <div className="relative mb-16">
//         <div
//           className="bg-[#6927D2] py-2 px-4 mt-10 md:mt-0 flex items-center rounded-lg"
//           style={{
//             boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
//           }}
//         >
//           <img src={rocket} alt="MVP Icon" className="w-4 h-4 mr-2" />

//           <h2 className="font-medium text-white font-albert md:text-base text-[10px] max-w-3xl mx-auto">
//             Your One-Stop Kit for MVP, Branding, and Social Media Success
//           </h2>
//         </div>

//         <div className="hidden  absolute -left-[15rem] top-[4.5rem] transform md:-translate-y-1/2 translate-y-5 translate-x-20 md:-translate-x-8 md:flex">
//           <div className="flex items-center">
//             <div className="flex py-1 px-3 mr-2 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
//               <img src={mvpIcon} alt="MVP Icon" className="w-4 h-4 mr-2" />
//               <span className="text-base font-albert font-medium text-white">
//                 MVP in 15-45 Days
//               </span>
//             </div>
//             <img
//               src={arrowLeft}
//               alt="Arrow Left"
//               className="w-[5rem] -rotate-[36deg] md:rotate-0"
//             />
//           </div>
//         </div>

//         {/* Right Arrow with Pay Later Icon */}
//         <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 translate-x-8 md:flex hidden items-center">
//           <img src={arrowRight} alt="Arrow Right" className="w-[5rem]" />
//           <div className="flex items-center ml-2">
//             <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
//               <img
//                 src={paylaterIcon}
//                 alt="Pay Later Icon"
//                 className="w-4 h-4 mr-2"
//               />
//               <span className="text-base font-albert font-medium text-white">
//                 Develop now Paylater
//               </span>
//             </div>
//           </div>
//         </div>
//         {/* Down Arrow */}
//         <div className="absolute  hidden md:block left-2/3 t-[5rem] bottom-[-6.6rem] transform -translate-x-1/2">
//           <img src={arrowDown} alt="Arrow Down" className="w-6" />

//           <div className="flex items-center ml-2 md:ml-0 ">
//             <div className="flex py-1 px-3 items-center justify-center   border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
//               <img
//                 src={paylaterIcon}
//                 alt="Pay Later Icon"
//                 className="w-4 h-4 mr-2"
//               />
//               <span className="text-base  font-albert font-medium text-white">
//                 Pitch to Product
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OneStopKit;
