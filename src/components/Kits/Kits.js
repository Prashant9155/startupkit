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
// import RatingSection from "./RatingSection";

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
//       {/* Sub-Headers */}
//       {/* <div className="flex items-center justify-center w-full md:mt-[1rem] mt-5  mx-auto mb-7">
//           <div className="flex items-center">
//             <div className="flex py-1 px-3 items-center justify-start border-[1px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_0px_rgba(0,_0,_0,_0.25)] backdrop-blur-[8px]">
//               <img
//                 src={pitchToProductIcon}
//                 alt="Pitch to Product Icon"
//                 className="w-4 h-5 mr-2"
//               />
//               <span className="text-base font-albert font-medium text-white">
//                 Pitch to Product
//               </span>
//             </div>
//           </div>
//         </div> */}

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

//       <RatingSection />
//     </div>
//   );
// };

// export default Kits;

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import client from "../../sanityClient";
import arrowLeft from "../../assets/leftArrow.png";
import arrowRight from "../../assets/rightArrow.png";
import arrowDown from "../../assets/downArrow.png";
import pitchToProductIcon from "../../assets/pitch-to-product.png";
import mvpIcon from "../../assets/mvp-icon.png";
import rocket from "../../assets/rocket.png";
import paylaterIcon from "../../assets/paylater-icon.png";
import reviewStar from "../../assets/reviewStar.png";
import RatingSection from "./RatingSection";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import OneStopKit from "./OneStopKit";
import SliderKit from "./SliderKit";
import OneStopKitMobile from "./OneStopKitMobile";

const Kits = () => {
  const [kitData, setKitData] = useState([]);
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

  useEffect(() => {
    const fetchData = async () => {
      const query = `*[_type == "kit"]{title, description}`;
      try {
        const data = await client.fetch(query);
        setKitData(data);
      } catch (error) {
        console.error("Error fetching data from Sanity:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="mt-5 flex md:flex-col flex-col-reverse items-center text-center mx:20">
        <div className="hidden md:block">
          <OneStopKit />
        </div>

        <div
          style={{ filter: "drop-shadow(0px 4.5px 0px rgba(0, 0, 0, 0.20))" }}
          className="grid md:grid-cols-3 gap-12 mt-20"
        >
          {kitData.map((kit, index) => (
            <div
              key={index}
              className={`bg-[#F3EBFF] hidden md:block pb-4 pt-5 px-4 w-[238px] text-center rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[30px]`}
            >
              <h3 className="text-2xl font-bold font-albert mb-4 mt-3">
                {kit.title}
              </h3>
              <p className="text-sm mb-6">
                <strong className="font-bold font-albert">
                  What It Does:{" "}
                </strong>
                <span className="font-light">
                  {kit.description?.whatItDoes}
                </span>
              </p>
              <p className="text-sm">
                <strong className="font-bold font-albert">
                  How It Helps:{" "}
                </strong>
                <span className="font-light">
                  {kit.description?.howItHelps}
                </span>
              </p>
            </div>
          ))}

          {/* <div className="block  md:hidden  mt-6 mx-16">
          <Slider {...settings} className="">
            {kitData.map((kit, index) => (
              <div
                key={index}
                className="bg-[#F3EBFF] h-52 pb-4  pt-5 px-4 w-full text-center  rounded-[30px]"
              >
                <h3 className="text-xl font-bold mb-3 mt-3">{kit.title}</h3>
                <p className="text-xs mb-6">
                  <strong className="font-bold text-black">
                    What It Does:
                  </strong>{" "}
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
        </div> */}
        </div>

        <div className="inline md:hidden">
          <OneStopKitMobile />
        </div>
        <RatingSection />
      </div>

      {/* <SliderKit /> */}
    </>
  );
};

export default Kits;
