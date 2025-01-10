// import React, { useState } from "react";
// import check from "../../assets/CheckSquare.png";
// import paylate from "../../assets/paylate.png";
// import pitch from "../../assets/pitch.png";
// import account from "../../assets/account.png";
// import mvp from "../../assets/mvp.png";

// const data = [
//   {
//     title: "DEVELOP NOW, PAY LATER",
//     icon: paylate,
//     points: [
//       "Start Development: Get started with just 20% upfront.",
//       "Flexible Payment Plans: Choose from 3, 6, or 9-month payment plans to suit your financial flow.",
//       "Pay in Tranches: Manage your cash flow by spreading out payments across project milestones.",
//       "Eligibility: Determined based on your project requirements and your business plan.",
//       "Closure System: Seamless post-delivery payments through tranches, ensuring flexibility after project completion.",
//     ],
//   },
//   {
//     title: "PITCH TO PERFECT",
//     icon: pitch,
//     points: [
//       "What It Does: Turn your idea into a fully developed, ready product.",
//       "End-to-End Process: We manage everything from design and development to the launch.",
//       "Vision Realized: We ensure the product meets your vision and business goals.",
//       "Full Support: You get continuous support from project management to post-launch guidance.",
//       "360° Marketing: Includes complete branding and marketing services to support your product’s growth.",
//     ],
//   },
//   {
//     title: "ACCOUNTABILITY",
//     icon: account,
//     points: [
//       "What It Does: We provide full clarity throughout the project lifecycle.",
//       "Agile Documentation: Every step documented with Agile methodology, ensuring flexibility and transparency.",
//       "Clear Costs: No hidden fees – transactions come with detailed cost breakdowns from the start.",
//       "Progress Tracking: Monitor your project’s progress in real-time with a dedicated dashboard.",
//       "Weekly Updates: Weekly updates featuring meetings and reports to  and aligned with the project’s direction.",
//     ],
//   },
//   {
//     title: "MVP IN 15–45 DAYS",
//     icon: mvp,
//     points: [
//       "Rapid Prototyping: Test your ideas with a working MVP.",
//       "Fast Development: From idea to MVP in just 15 to 45 days, reducing time to market.",
//       "Strategic Launch: Ensures your product is delivered to the market smoothly.",
//       "Marketing & Distribution: We help you line up the right channels and materials for a successful launch.",
//       "3 Months Free Support: Enjoy free support post-launch to resolve issues and make improvements.",
//     ],
//   },
// ];

// const ChooseUs = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const handlePrev = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? data.length - 1 : prevIndex - 1
//     );
//   };

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === data.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   return (
//     <div>
//       <div className="text-center md:mt-36 mt-20">
//         <h1 className="md:text-4xl text-xl md:mb-4 mb-2 font-albert font-bold">
//           Why choose StartupKit?
//         </h1>
//         <h2
//           className="font-bold font-albert md:text-2xl text-sm md:mb-20 mb-10"
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           We're not just developers; we're your partners in innovation. Here's
//           what sets us apart:
//         </h2>
//       </div>

//       {/* Desktop View */}
//       <div className="hidden md:grid md:mx-10 mx-6 md:mb-36  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
//         {data.map((section, index) => (
//           <div
//             key={index}
//             style={{
//               background:
//                 "linear-gradient(336deg, #A275DA -7.8%, #4141FA 108.37%)",
//             }}
//             className="bg-white rounded-lg p-2 border border-gray-200"
//           >
//             <div className="flex py-4 justify-center items-center">
//               <img src={section.icon} className="w-10 h-10 items-center" />
//               <h3 className="text-base capitalize font-albert font-semibold text-white">
//                 {section.title}
//               </h3>
//             </div>
//             <ul className="space-y-7 bg-white md:px-4 px-2 md:py-10 pt-7 pb-10 rounded-lg">
//               {section.points.map((point, i) => {
//                 const [highlightedText, restText] = point.split(": ");
//                 return (
//                   <li key={i} className="text-xs flex items-start">
//                     <img
//                       src={check}
//                       className="w-4 h-4 mr-3 flex-shrink-0"
//                       alt="check"
//                     />
//                     <span className="font-bold md:text-sm text-xs">
//                       {highlightedText}:
//                       <span className="ml-2 font-light font-albert md:text-sm text-xs">
//                         {restText}
//                       </span>
//                     </span>
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         ))}
//       </div>

//       {/* Mobile View */}
//       <div className="md:hidden mx-6 mb-20">
//         <div
//           style={{
//             background:
//               "linear-gradient(336deg, #A275DA -7.8%, #4141FA 108.37%)",
//           }}
//           className="bg-white rounded-lg p-4 border border-gray-200"
//         >
//           <div className="flex py-4 justify-center items-center">
//             <img
//               src={data[currentIndex].icon}
//               className="w-10 h-10 items-center"
//             />
//             <h3 className="text-base capitalize font-albert font-semibold text-white">
//               {data[currentIndex].title}
//             </h3>
//           </div>
//           <ul className="space-y-7 bg-white px-4 py-10 rounded-lg">
//             {data[currentIndex].points.map((point, i) => {
//               const [highlightedText, restText] = point.split(": ");
//               return (
//                 <li key={i} className="text-xs flex items-start">
//                   <img
//                     src={check}
//                     className="w-4 h-4 mr-3 flex-shrink-0"
//                     alt="check"
//                   />
//                   <span className="font-bold text-xs">
//                     {highlightedText}:
//                     <span className="ml-2 font-light font-albert text-xs">
//                       {restText}
//                     </span>
//                   </span>
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         <div className="flex mt-5 gap-2">
//           <button
//             onClick={handlePrev}
//             style={{ background: "rgba(105, 39, 210, 0.50)" }}
//             className="px-2 py-2  rounded-full text-sm"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="17"
//               height="17"
//               viewBox="0 0 17 17"
//               fill="none"
//             >
//               <path
//                 d="M2.3077 8.22796L6.87913 3.55925C6.97444 3.46191 7.10371 3.40723 7.2385 3.40723C7.37328 3.40723 7.50255 3.46191 7.59786 3.55925C7.69317 3.65659 7.74672 3.78861 7.74672 3.92626C7.74672 4.06392 7.69317 4.19594 7.59786 4.29328L3.8931 8.07623L13.8417 8.07623C13.9764 8.07623 14.1056 8.13088 14.2008 8.22816C14.2961 8.32545 14.3496 8.45739 14.3496 8.59497C14.3496 8.73255 14.2961 8.8645 14.2008 8.96178C14.1056 9.05906 13.9764 9.11372 13.8417 9.11372L3.8931 9.11372L7.59786 12.8967C7.69317 12.994 7.74672 13.126 7.74672 13.2637C7.74672 13.4013 7.69317 13.5334 7.59786 13.6307C7.50255 13.728 7.37329 13.7827 7.2385 13.7827C7.10371 13.7827 6.97444 13.728 6.87913 13.6307L2.3077 8.96199C2.26048 8.91381 2.22301 8.8566 2.19745 8.79362C2.17189 8.73065 2.15873 8.66315 2.15873 8.59497C2.15873 8.5268 2.17189 8.4593 2.19745 8.39633C2.22301 8.33335 2.26048 8.27614 2.3077 8.22796Z"
//                 fill="black"
//               />
//             </svg>
//           </button>
//           <button
//             style={{ background: "rgba(105, 39, 210, 0.50)" }}
//             onClick={handleNext}
//             className="px-2 py-2  rounded-full "
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="17"
//               height="18"
//               viewBox="0 0 17 18"
//               fill="none"
//             >
//               <path
//                 d="M14.331 9.2364L9.75954 13.9051C9.66423 14.0024 9.53496 14.0571 9.40017 14.0571C9.26539 14.0571 9.13612 14.0024 9.04081 13.9051C8.9455 13.8078 8.89195 13.6757 8.89195 13.5381C8.89195 13.4004 8.9455 13.2684 9.04081 13.1711L12.7456 9.38813H2.797C2.66229 9.38813 2.53309 9.33348 2.43783 9.23619C2.34258 9.13891 2.28906 9.00696 2.28906 8.86938C2.28906 8.7318 2.34258 8.59986 2.43783 8.50257C2.53309 8.40529 2.66229 8.35064 2.797 8.35064H12.7456L9.04081 4.56769C8.9455 4.47035 8.89195 4.33833 8.89195 4.20067C8.89195 4.06302 8.9455 3.931 9.04081 3.83366C9.13612 3.73632 9.26539 3.68164 9.40017 3.68164C9.53496 3.68164 9.66423 3.73632 9.75954 3.83366L14.331 8.50237C14.3782 8.55055 14.4157 8.60776 14.4412 8.67073C14.4668 8.73371 14.4799 8.80121 14.4799 8.86938C14.4799 8.93755 14.4668 9.00506 14.4412 9.06803C14.4157 9.13101 14.3782 9.18822 14.331 9.2364Z"
//                 fill="black"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChooseUs;

import React, { useState, useEffect } from "react";
import check from "../../assets/CheckSquare.png";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";

// Initialize the image URL builder
const builder = imageUrlBuilder(client);

// Helper function to generate image URLs
function urlFor(source) {
  return builder.image(source);
}

const ChooseUs = () => {
  const [data, setData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch data from Sanity on component mount
  useEffect(() => {
    const fetchData = async () => {
      const query = '*[_type == "chooseUsSection"]';
      const result = await client.fetch(query);
      setData(result);
    };

    fetchData();
  }, []);

  // Handlers for previous and next buttons
  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? data.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === data.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div>
      {/* Header Section */}
      <div className="text-center md:mt-36 mt-20">
        <h1 className="md:text-4xl text-xl md:mb-4 mb-2 font-albert font-bold">
          Why choose StartupKit?
        </h1>
        <h2
          className="font-bold font-albert md:text-2xl text-sm md:mb-20 mb-10"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          We're not just developers; we're your partners in innovation. Here's
          what sets us apart:
        </h2>
      </div>

      {/* Desktop View */}
      <div className="hidden md:grid md:mx-10 mx-6 md:mb-36 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        {data.map((section, index) => (
          <div
            key={index}
            style={{
              background:
                "linear-gradient(336deg, #A275DA -7.8%, #4141FA 108.37%)",
            }}
            className="bg-white rounded-lg p-2 border border-gray-200"
          >
            <div className="flex py-4 justify-center items-center">
              <img
                src={section.icon ? urlFor(section.icon).url() : check}
                className="w-10 h-10 items-center"
                alt={section.title || "Default Icon"}
              />

              <h3 className="text-base capitalize font-albert font-semibold text-white">
                {section.title}
              </h3>
            </div>
            <ul className="space-y-7 bg-white md:px-4 px-2 md:py-10 pt-7 pb-10 rounded-lg">
              {section.points.map((point, i) => {
                const [highlightedText, restText] = point.split(": ");
                return (
                  <li key={i} className="text-xs flex items-start">
                    <img
                      src={check}
                      className="w-4 h-4 mr-3 flex-shrink-0"
                      alt="check"
                    />
                    <span className="font-bold md:text-sm text-xs">
                      {highlightedText}:
                      <span className="ml-2 font-light font-albert md:text-sm text-xs">
                        {restText}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden mx-6 mb-20">
        <div
          style={{
            background:
              "linear-gradient(336deg, #A275DA -7.8%, #4141FA 108.37%)",
          }}
          className="bg-white rounded-lg p-4 border border-gray-200"
        >
          <div className="flex py-4 justify-center items-center">
            <img
              src={
                data[currentIndex]?.icon
                  ? urlFor(data[currentIndex]?.icon).url()
                  : check
              }
              className="w-10 h-10 items-center"
              alt={data[currentIndex]?.title || "Default Icon"}
            />

            <h3 className="text-base capitalize font-albert font-semibold text-white">
              {data[currentIndex]?.title || "Section Title"}
            </h3>
          </div>
          <ul className="space-y-7 bg-white px-4 py-10 rounded-lg">
            {data[currentIndex]?.points?.map((point, i) => {
              const [highlightedText, restText] = point.split(": ");
              return (
                <li key={i} className="text-xs flex items-start">
                  <img
                    src={check}
                    className="w-4 h-4 mr-3 flex-shrink-0"
                    alt="check"
                  />
                  <span className="font-bold text-xs">
                    {highlightedText}:
                    <span className="ml-2 font-light font-albert text-xs">
                      {restText}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Navigation Buttons */}
        <div className="flex mt-5 gap-2">
          <button
            onClick={handlePrev}
            style={{ background: "rgba(105, 39, 210, 0.50)" }}
            className="px-2 py-2 rounded-full text-sm"
          >
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 17 17"
                fill="none"
              >
                <path
                  d="M2.3077 8.22796L6.87913 3.55925C6.97444 3.46191 7.10371 3.40723 7.2385 3.40723C7.37328 3.40723 7.50255 3.46191 7.59786 3.55925C7.69317 3.65659 7.74672 3.78861 7.74672 3.92626C7.74672 4.06392 7.69317 4.19594 7.59786 4.29328L3.8931 8.07623L13.8417 8.07623C13.9764 8.07623 14.1056 8.13088 14.2008 8.22816C14.2961 8.32545 14.3496 8.45739 14.3496 8.59497C14.3496 8.73255 14.2961 8.8645 14.2008 8.96178C14.1056 9.05906 13.9764 9.11372 13.8417 9.11372L3.8931 9.11372L7.59786 12.8967C7.69317 12.994 7.74672 13.126 7.74672 13.2637C7.74672 13.4013 7.69317 13.5334 7.59786 13.6307C7.50255 13.728 7.37329 13.7827 7.2385 13.7827C7.10371 13.7827 6.97444 13.728 6.87913 13.6307L2.3077 8.96199C2.26048 8.91381 2.22301 8.8566 2.19745 8.79362C2.17189 8.73065 2.15873 8.66315 2.15873 8.59497C2.15873 8.5268 2.17189 8.4593 2.19745 8.39633C2.22301 8.33335 2.26048 8.27614 2.3077 8.22796Z"
                  fill="black"
                />
              </svg>
            </span>
          </button>

          <button
            onClick={handleNext}
            style={{ background: "rgba(105, 39, 210, 0.50)" }}
            className="px-2 py-2 rounded-full"
          >
            {/* SVG for Next Button */}
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="18"
                viewBox="0 0 17 18"
                fill="none"
              >
                <path
                  d="M14.331 9.2364L9.75954 13.9051C9.66423 14.0024 9.53496 14.0571 9.40017 14.0571C9.26539 14.0571 9.13612 14.0024 9.04081 13.9051C8.9455 13.8078 8.89195 13.6757 8.89195 13.5381C8.89195 13.4004 8.9455 13.2684 9.04081 13.1711L12.7456 9.38813H2.797C2.66229 9.38813 2.53309 9.33348 2.43783 9.23619C2.34258 9.13891 2.28906 9.00696 2.28906 8.86938C2.28906 8.7318 2.34258 8.59986 2.43783 8.50257C2.53309 8.40529 2.66229 8.35064 2.797 8.35064H12.7456L9.04081 4.56769C8.9455 4.47035 8.89195 4.33833 8.89195 4.20067C8.89195 4.06302 8.9455 3.931 9.04081 3.83366C9.13612 3.73632 9.26539 3.68164 9.40017 3.68164C9.53496 3.68164 9.66423 3.73632 9.75954 3.83366L14.331 8.50237C14.3782 8.55055 14.4157 8.60776 14.4412 8.67073C14.4668 8.73371 14.4799 8.80121 14.4799 8.86938C14.4799 8.93755 14.4668 9.00506 14.4412 9.06803C14.4157 9.13101 14.3782 9.18822 14.331 9.2364Z"
                  fill="black"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChooseUs;
