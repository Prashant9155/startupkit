// import React from "react";
// import Slider from "react-slick";
// import arrowLeft from "../../assets/leftArrow.png";
// import arrowRight from "../../assets/rightArrow.png";
// import arrowDown from "../../assets/downArrow.png";
// import pitchToProductIcon from "../../assets/pitch-to-product.png";
// import mvpIcon from "../../assets/mvp-icon.png";
// import rocket from "../../assets/rocket.png";
// import paylaterIcon from "../../assets/paylater-icon.png";
// import reviewStar from "../../assets/reviewStar.png";

// const kitData = [
//   {
//     title: "Brand Kit",
//     bgColor: "bg-[#F3EBFF]",
//     description: {
//       whatItDoes:
//         "Complete brand setup with logo, UI/UX design, and brand guidelines.",
//       howItHelps:
//         "Builds credibility with a unified brand presence that connects with your audience and strengthens brand recall.",
//     },
//   },
//   {
//     title: "Tech Kit",
//     // bgColor: "bg-gray-100",
//     description: {
//       whatItDoes:
//         "Develop your app or website, delivering a functional MVP in 45-90 days.",
//       howItHelps:
//         "Enables rapid market entry to validate and iterate on your idea, gaining user feedback and traction fast.",
//     },
//   },
//   {
//     title: "Social Media Kit",
//     // bgColor: "bg-gray-100",
//     description: {
//       whatItDoes:
//         "Optimized social profiles, content templates, and an actionable social media plan.",
//       howItHelps:
//         "Enhances visibility and engagement, growing a loyal audience through consistent, impactful content.",
//     },
//   },
// ];

// const Kits = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     arrows: false,
//     // customPaging: () => (
//     //   <div className="w-4 h-4 bg-gray-300 rounded-full mx-1 cursor-pointer transition-all duration-300"></div>
//     // ),
//     // appendDots: (dots) => (
//     //   <div className="flex justify-center mt-4">
//     //     <ul className="flex space-x-2">{dots}</ul>
//     //   </div>
//     // ),
//   };

//   return (
//     <div className="mt-4 flex md:flex-col flex-col-reverse items-center text-center mx:20">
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

//         {/* <div className="absolute -left-[15rem] top-[4.5rem] transform md:-translate-y-1/2 translate-y-5 translate-x-20 md:-translate-x-8 flex">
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
//         </div> */}

//         {/* Right Arrow with Pay Later Icon */}
//         {/* <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 translate-x-8 flex items-center">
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
//         </div> */}
//         {/* Down Arrow */}
//         {/* <div className="absolute left-1/2 t-[5rem] bottom-[-4.5rem] transform -translate-x-1/2">
//           <img src={arrowDown} alt="Arrow Down" className="w-6" />
//         </div> */}
//       </div>

//       {/* Sub-Headers */}
//       {/* <div className="flex items-center justify-center w-full md:mt-[1rem] mt-5  mx-auto mb-7">
//         <div className="flex items-center">
//           <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
//             <img
//               src={pitchToProductIcon}
//               alt="Pitch to Product Icon"
//               className="w-4 h-5 mr-2"
//             />
//             <span className="text-base font-albert font-medium text-white">
//               Pitch to Product
//             </span>
//           </div>
//         </div>
//       </div> */}

//       {/* Kits Section */}
//       <div
//         style={{ filter: "drop-shadow(0px 4.5px 0px rgba(0, 0, 0, 0.20))" }}
//         className="grid grid-cols-1 sm:grid-cols-3 gap-12"
//       >
//         {/* <div className=""> */}
//         {kitData.map((kit, index) => (
//           <div
//             key={index}
//             className={`bg-[#F3EBFF] hidden md:block  pb-4 pt-5 px-4  w-[238px]  text-center rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[30px]`}
//           >
//             <h3 className="text-2xl font-bold font-albert mb-4  mt-3">
//               {kit.title}
//             </h3>
//             <p className="text-sm mb-6">
//               <strong className="font-bold font-albert">What It Does: </strong>
//               <span className="font-light">{kit.description.whatItDoes}</span>
//             </p>
//             <p className="text-sm">
//               <strong className="font-bold font-albert">How It Helps: </strong>
//               <span className="font-light">{kit.description.howItHelps}</span>
//             </p>
//           </div>
//         ))}
//         {/* </div> */}

//         {/* Carousel for smaller devices */}
//         <div className="block md:hidden mt-6 mx-16">
//           <Slider {...settings} className="">
//             {kitData.map((kit, index) => (
//               <div
//                 key={index}
//                 className="bg-[#F3EBFF]  h-52 pb-4 pt-5 px-4 w-full text-center rounded-[30px]"
//               >
//                 <h3 className="text-xl font-bold mb-3 mt-3">{kit.title}</h3>
//                 <p className="text-xs mb-6">
//                   <strong className="font-bold">What It Does:</strong>{" "}
//                   <span className="font-light">
//                     {kit.description.whatItDoes}
//                   </span>
//                 </p>
//                 <p className="text-xs">
//                   <strong className="font-bold">How It Helps:</strong>{" "}
//                   <span className="font-light">
//                     {kit.description.howItHelps}
//                   </span>
//                 </p>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </div>

//       <div className="md:mt-8 mt-1 text-center">
//         <div className="flex items-center justify-center md:mb-4 mb-2 space-x-8">
//           <div>
//             <p className="text-2xl font-bold text-black flex items-center space-x-2">
//               <span className="font-bold font-albert md:text-2xl text-lg">
//                 4.8
//               </span>
//               <span>
//                 <img src={reviewStar} className="w-4 h-4 md:w-5 md:h-5" />
//               </span>
//             </p>
//             <p className="font-albert font-normal text-left mt-2 md:text-sm text-xs">
//               Rating
//             </p>
//           </div>
//           <div className="flex flex-col items-start space-y-2">
//             <div className="flex items-center space-x-4">
//               <p className="md:text-2xl text-lg font-bold text-black font-albert">
//                 25+
//               </p>
//               <div className="flex items-center">
//                 <div className="relative flex">
//                   <img
//                     src="https://ui-avatars.com/api/?name=John+Doe&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white"
//                     style={{ zIndex: 3 }}
//                   />
//                   <img
//                     src="https://ui-avatars.com/api/?name=Jane+Boe&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white absolute left-5"
//                     style={{ zIndex: 2 }}
//                   />
//                   <img
//                     src="https://ui-avatars.com/api/?name=Smith+Lee&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white absolute left-10"
//                     style={{ zIndex: 1 }}
//                   />
//                 </div>
//               </div>
//             </div>
//             <p className=" md:text-sm text-xs font-normal font-albert">
//               Satisfied Start-Ups
//             </p>
//           </div>
//         </div>
//         <button
//           className="bg-black rounded-lg text-white md:px-6 px-4 md:py-3 py-2 md:text-base text-xs font-albert font-semibold"
//           style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
//         >
//           Count Me In — Let’s Talk
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Kits;

import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import arrowLeft from "../../assets/leftArrow.png";
import arrowRight from "../../assets/rightArrow.png";
import arrowDown from "../../assets/downArrow.png";
import pitchToProductIcon from "../../assets/pitch-to-product.png";
import mvpIcon from "../../assets/mvp-icon.png";
import rocket from "../../assets/rocket.png";
import paylaterIcon from "../../assets/paylater-icon.png";
import reviewStar from "../../assets/reviewStar.png";
import client from "../../sanityClient";

const Kits = () => {
  const [kitData, setKitData] = useState([]);

  useEffect(() => {
    // Fetch kit data from Sanity
    client
      .fetch('*[_type == "kit"]')
      .then((data) => setKitData(data))
      .catch(console.error);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <div className="mt-4 flex md:flex-col flex-col-reverse items-center text-center mx:20">
      {/* Main Header */}
      <div className="relative mb-16">
        <div
          className="bg-[#6927D2] py-2 px-4 mt-10 md:mt-0 flex items-center rounded-lg"
          style={{
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          <img src={rocket} alt="MVP Icon" className="w-4 h-4 mr-2" />

          <h2 className="font-medium text-white font-albert md:text-base text-[10px] max-w-3xl mx-auto">
            Your One-Stop Kit for MVP, Branding, and Social Media Success
          </h2>
        </div>
      </div>

      {/* Kits Section */}
      <div
        style={{ filter: "drop-shadow(0px 4.5px 0px rgba(0, 0, 0, 0.20))" }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-12"
      >
        {kitData.map((kit, index) => (
          <div
            key={index}
            className={`bg-[#F3EBFF] hidden md:block pb-4 pt-5 px-4 w-[238px] text-center rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[30px]`}
            style={{ backgroundColor: kit.bgColor }}
          >
            <h3 className="text-2xl font-bold font-albert mb-4 mt-3">
              {kit.title}
            </h3>
            <p className="text-sm mb-6">
              <strong className="font-bold font-albert">What It Does: </strong>
              <span className="font-light">{kit.description?.whatItDoes}</span>
            </p>
            <p className="text-sm">
              <strong className="font-bold font-albert">How It Helps: </strong>
              <span className="font-light">{kit.description?.howItHelps}</span>
            </p>
          </div>
        ))}

        {/* Carousel for smaller devices */}
        <div className="block md:hidden mt-6 mx-16">
          <Slider {...settings} className="">
            {kitData.map((kit, index) => (
              <div
                key={index}
                className="bg-[#F3EBFF] h-52 pb-4 pt-5 px-4 w-full text-center rounded-[30px]"
                style={{ backgroundColor: kit.bgColor }}
              >
                <h3 className="text-xl font-bold mb-3 mt-3">{kit.title}</h3>
                <p className="text-xs mb-6">
                  <strong className="font-bold">What It Does:</strong>{" "}
                  <span className="font-light">
                    {kit.description?.whatItDoes}
                  </span>
                </p>
                <p className="text-xs">
                  <strong className="font-bold">How It Helps:</strong>{" "}
                  <span className="font-light">
                    {kit.description?.howItHelps}
                  </span>
                </p>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <div className="md:mt-8 mt-1 text-center">
        <div className="flex items-center justify-center md:mb-4 mb-2 space-x-8">
          <div>
            <p className="text-2xl font-bold text-black flex items-center space-x-2">
              <span className="font-bold font-albert md:text-2xl text-lg">
                4.8
              </span>
              <span>
                <img src={reviewStar} className="w-4 h-4 md:w-5 md:h-5" />
              </span>
            </p>
            <p className="font-albert font-normal text-left mt-2 md:text-sm text-xs">
              Rating
            </p>
          </div>
          <div className="flex flex-col items-start space-y-2">
            <div className="flex items-center space-x-4">
              <p className="md:text-2xl text-lg font-bold text-black font-albert">
                25+
              </p>
              <div className="flex items-center">
                <div className="relative flex">
                  <img
                    src="https://ui-avatars.com/api/?name=John+Doe&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white"
                    style={{ zIndex: 3 }}
                  />
                  <img
                    src="https://ui-avatars.com/api/?name=Jane+Boe&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white absolute left-5"
                    style={{ zIndex: 2 }}
                  />
                  <img
                    src="https://ui-avatars.com/api/?name=Smith+Lee&size=24"
                    alt="avatar"
                    className="w-7 h-7 rounded-full border-2 border-white absolute left-10"
                    style={{ zIndex: 1 }}
                  />
                </div>
              </div>
            </div>
            <p className="md:text-sm text-xs font-normal font-albert">
              Satisfied Start-Ups
            </p>
          </div>
        </div>
        <button
          className="bg-black rounded-lg text-white md:px-6 px-4 md:py-3 py-2 md:text-base text-xs font-albert font-semibold"
          style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
        >
          Count Me In — Let’s Talk
        </button>
      </div>
    </div>
  );
};

export default Kits;
