// import React, { useState } from "react";
// import tick from "../../assets/tick.png";
// const pricingPlans = [
//   {
//     title: "Basic",
//     price: "3000 USD",
//     description:
//       "Transform your Figma designs into fully functional frontend applications.",
//     features: [
//       "Perfect conversion from Figma",
//       "Responsive design implementation",
//       "UI Best-in-class and animation",
//       "Cross-browser compatibility",
//       "Optimization for performance",
//     ],
//     buttonText: "Get your Designs Coded",
//     buttonLink: "#",
//   },
//   {
//     title: "Pro",
//     price: "5500 USD",
//     description:
//       "Develop a complete Minimum Viable Product (MVP) tailored to your needs.",
//     features: [
//       "Full MVP Requirements",
//       "Analytics & Payment Integrations",
//       "User authentication /authorization",
//       "Analytics & Payment Integrations",
//       "Full MVP Requirements",
//     ],
//     buttonText: "Start your MVP Journey",
//     buttonLink: "#",
//   },
//   {
//     title: "Enterprise",
//     price: "Starting @ 8000 USD",
//     description:
//       "Develop a complete Minimum Viable Product (MVP) tailored to your needs.",
//     features: [
//       "Regular sprint planning and delivery",
//       "Scalability improvements",
//       "Performance optimization",
//       "Feature-focused development",
//       "Ongoing maintenance and support",
//     ],
//     buttonText: "Discuss your Project",
//     buttonLink: "#",
//   },
// ];
// const PricingMobile = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Function to navigate to the next card
//   const nextCard = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % pricingPlans.length);
//   };

//   // Function to navigate to the previous card
//   const prevCard = () => {
//     setCurrentIndex(
//       (prevIndex) => (prevIndex - 1 + pricingPlans.length) % pricingPlans.length
//     );
//   };
//   return (
//     <div>
//       <div className="md:hidden w-full">
//         {/* Render the current card based on currentIndex */}
//         <div
//           key={currentIndex}
//           className={`w-full border border-[#A275DA] rounded-lg p-7 flex flex-col text-center ${
//             pricingPlans[currentIndex].title === "Pro"
//               ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
//               : "bg-white"
//           }`}
//         >
//           <h2 className="text-2xl font-bold font-albert text-left mb-4">
//             {pricingPlans[currentIndex].title}
//           </h2>
//           <p className="text-xl font-bold font-albert text-left mb-4">
//             {pricingPlans[currentIndex].price}
//           </p>
//           <p className="font-albert font-light text-sm mb-7 text-left">
//             {pricingPlans[currentIndex].description}
//           </p>
//           <ul className="mb-6 space-y-2">
//             {pricingPlans[currentIndex].features.map((feature, i) => (
//               <li
//                 key={i}
//                 className="flex items-center text-black md:text-sm text-xs font-albert font-normal text-left"
//               >
//                 <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
//                 {feature}
//               </li>
//             ))}
//           </ul>
//           <div
//             className={`rounded-xl flex justify-center items-center px-2 py-3 ${
//               pricingPlans[currentIndex].title === "Pro"
//                 ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
//                 : ""
//             }`}
//             style={{
//               boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
//             }}
//           >
//             <a href={pricingPlans[currentIndex].buttonLink}>
//               <p
//                 className={`md:text-lg text-base font-bold font-albert ${
//                   pricingPlans[currentIndex].title === "Pro"
//                     ? "text-white"
//                     : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
//                 }`}
//               >
//                 {pricingPlans[currentIndex].buttonText}
//               </p>
//             </a>
//           </div>
//           <p className="text-left italic text-xs font-albert font-normal mt-5">
//             * applicable taxes
//           </p>
//         </div>

//         {/* Prev and Next buttons for mobile view */}
//         <div className="flex gap-3 w-full mt-4">
//           <button
//             onClick={prevCard}
//             className="bg-purple-500 text-white px-2 py-2 rounded-full"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="23"
//               height="22"
//               viewBox="0 0 23 22"
//               fill="none"
//             >
//               <path
//                 d="M3.68181 10.7398L9.74947 4.67212C9.87597 4.54561 10.0475 4.47454 10.2265 4.47454C10.4054 4.47454 10.5769 4.54561 10.7034 4.67212C10.8299 4.79862 10.901 4.9702 10.901 5.1491C10.901 5.32801 10.8299 5.49958 10.7034 5.62609L5.78611 10.5426L18.9909 10.5426C19.1697 10.5426 19.3411 10.6136 19.4676 10.74C19.594 10.8665 19.665 11.038 19.665 11.2168C19.665 11.3956 19.594 11.567 19.4676 11.6935C19.3411 11.8199 19.1697 11.8909 18.9909 11.8909L5.78611 11.8909L10.7034 16.8074C10.8299 16.9339 10.901 17.1055 10.901 17.2844C10.901 17.4633 10.8299 17.6349 10.7034 17.7614C10.5769 17.8879 10.4054 17.959 10.2265 17.959C10.0476 17.959 9.87597 17.8879 9.74947 17.7614L3.68181 11.6938C3.61912 11.6311 3.5694 11.5568 3.53547 11.4749C3.50154 11.3931 3.48408 11.3054 3.48408 11.2168C3.48408 11.1282 3.50154 11.0404 3.53547 10.9586C3.5694 10.8767 3.61912 10.8024 3.68181 10.7398Z"
//                 fill="black"
//               />
//             </svg>
//           </button>
//           <button
//             onClick={nextCard}
//             className="bg-purple-500 text-white px-2 py-2 rounded-full"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="22"
//               height="23"
//               viewBox="0 0 22 23"
//               fill="none"
//             >
//               <path
//                 d="M18.7918 12.0512L12.7242 18.1189C12.5977 18.2454 12.4261 18.3165 12.2472 18.3165C12.0683 18.3165 11.8967 18.2454 11.7702 18.1189C11.6437 17.9924 11.5726 17.8208 11.5726 17.6419C11.5726 17.463 11.6437 17.2914 11.7702 17.1649L16.6875 12.2484H3.48278C3.30397 12.2484 3.13249 12.1774 3.00606 12.051C2.87962 11.9245 2.80859 11.7531 2.80859 11.5743C2.80859 11.3954 2.87962 11.224 3.00606 11.0975C3.13249 10.9711 3.30397 10.9001 3.48278 10.9001H16.6875L11.7702 5.98358C11.6437 5.85707 11.5726 5.68549 11.5726 5.50659C11.5726 5.32769 11.6437 5.15611 11.7702 5.02961C11.8967 4.9031 12.0683 4.83203 12.2472 4.83203C12.4261 4.83203 12.5977 4.9031 12.7242 5.02961L18.7918 11.0973C18.8545 11.1599 18.9042 11.2342 18.9382 11.3161C18.9721 11.3979 18.9896 11.4857 18.9896 11.5743C18.9896 11.6628 18.9721 11.7506 18.9382 11.8324C18.9042 11.9143 18.8545 11.9886 18.7918 12.0512Z"
//                 fill="black"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PricingMobile;

import React, { useState, useEffect } from "react";
import sanityClient from "../../sanityClient"; // Adjust the path to your Sanity client
import tick from "../../assets/tick.png";

const PricingMobile = () => {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch pricing plans from Sanity
  useEffect(() => {
    sanityClient
      .fetch(
        `*[_type == "pricingPlan"]{
          title,
          price,
          description,
          features,
          buttonText,
          buttonLink,
          highlight
        }`
      )
      .then((data) => setPricingPlans(data))
      .catch(console.error);
  }, []);

  // Navigate to the next card
  const nextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % pricingPlans.length);
  };

  // Navigate to the previous card
  const prevCard = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + pricingPlans.length) % pricingPlans.length
    );
  };

  return (
    <div>
      <div className="md:hidden w-full">
        {pricingPlans.length > 0 && (
          <div
            key={currentIndex}
            className={`w-full border border-[#A275DA] rounded-lg p-7 flex flex-col text-center ${
              pricingPlans[currentIndex].highlight
                ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
                : "bg-white"
            }`}
          >
            <h2 className="text-2xl font-bold font-albert text-left mb-4">
              {pricingPlans[currentIndex].title}
            </h2>
            <p className="text-xl font-bold font-albert text-left mb-4">
              {pricingPlans[currentIndex].price}
            </p>
            <p className="font-albert font-light text-sm mb-7 text-left">
              {pricingPlans[currentIndex].description}
            </p>
            <ul className="mb-6 space-y-2">
              {pricingPlans[currentIndex].features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-center text-black md:text-sm text-xs font-albert font-normal text-left"
                >
                  <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
            <div
              className={`rounded-xl flex justify-center items-center px-2 py-3 ${
                pricingPlans[currentIndex].highlight
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                  : ""
              }`}
              style={{
                boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
              }}
            >
              <a href={pricingPlans[currentIndex].buttonLink}>
                <p
                  className={`md:text-lg text-base font-bold font-albert ${
                    pricingPlans[currentIndex].highlight
                      ? "text-white"
                      : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
                  }`}
                >
                  {pricingPlans[currentIndex].buttonText}
                </p>
              </a>
            </div>
            <p className="text-left italic text-xs font-albert font-normal mt-5">
              * applicable taxes
            </p>
          </div>
        )}

        {/* Prev and Next buttons for mobile view */}
        <div className="flex gap-3 w-full mt-4">
          <button
            onClick={prevCard}
            className="bg-purple-500 text-white px-2 py-2 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="22"
              viewBox="0 0 23 22"
              fill="none"
            >
              <path
                d="M3.68181 10.7398L9.74947 4.67212C9.87597 4.54561 10.0475 4.47454 10.2265 4.47454C10.4054 4.47454 10.5769 4.54561 10.7034 4.67212C10.8299 4.79862 10.901 4.9702 10.901 5.1491C10.901 5.32801 10.8299 5.49958 10.7034 5.62609L5.78611 10.5426L18.9909 10.5426C19.1697 10.5426 19.3411 10.6136 19.4676 10.74C19.594 10.8665 19.665 11.038 19.665 11.2168C19.665 11.3956 19.594 11.567 19.4676 11.6935C19.3411 11.8199 19.1697 11.8909 18.9909 11.8909L5.78611 11.8909L10.7034 16.8074C10.8299 16.9339 10.901 17.1055 10.901 17.2844C10.901 17.4633 10.8299 17.6349 10.7034 17.7614C10.5769 17.8879 10.4054 17.959 10.2265 17.959C10.0476 17.959 9.87597 17.8879 9.74947 17.7614L3.68181 11.6938C3.61912 11.6311 3.5694 11.5568 3.53547 11.4749C3.50154 11.3931 3.48408 11.3054 3.48408 11.2168C3.48408 11.1282 3.50154 11.0404 3.53547 10.9586C3.5694 10.8767 3.61912 10.8024 3.68181 10.7398Z"
                fill="black"
              />
            </svg>
          </button>
          <button
            onClick={nextCard}
            className="bg-purple-500 text-white px-2 py-2 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="23"
              viewBox="0 0 22 23"
              fill="none"
            >
              <path
                d="M18.7918 12.0512L12.7242 18.1189C12.5977 18.2454 12.4261 18.3165 12.2472 18.3165C12.0683 18.3165 11.8967 18.2454 11.7702 18.1189C11.6437 17.9924 11.5726 17.8208 11.5726 17.6419C11.5726 17.463 11.6437 17.2914 11.7702 17.1649L16.6875 12.2484H3.48278C3.30397 12.2484 3.13249 12.1774 3.00606 12.051C2.87962 11.9245 2.80859 11.7531 2.80859 11.5743C2.80859 11.3954 2.87962 11.224 3.00606 11.0975C3.13249 10.9711 3.30397 10.9001 3.48278 10.9001H16.6875L11.7702 5.98358C11.6437 5.85707 11.5726 5.68549 11.5726 5.50659C11.5726 5.32769 11.6437 5.15611 11.7702 5.02961C11.8967 4.9031 12.0683 4.83203 12.2472 4.83203C12.4261 4.83203 12.5977 4.9031 12.7242 5.02961L18.7918 11.0973C18.8545 11.1599 18.9042 11.2342 18.9382 11.3161C18.9721 11.3979 18.9896 11.4857 18.9896 11.5743C18.9896 11.6628 18.9721 11.7506 18.9382 11.8324C18.9042 11.9143 18.8545 11.9886 18.7918 12.0512Z"
                fill="black"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingMobile;
