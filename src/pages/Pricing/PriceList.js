// import React, { useState } from "react";
// import tick from "../../assets/tick.png";
// import PricingMobile from "./PricingMobile";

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

// const PriceList = () => {
//   return (
//     <div className="flex flex-col items-center md:px-6 md:py-10 mx-5">
//       <h1 className="md:mb-6 mb-3 md:text-4xl text-xl font-bold">
//         From zero to IPO
//       </h1>
//       <p
//         style={{
//           color: "transparent",
//           background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//           backgroundClip: "text",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}
//         className="md:text-2xl text-sm font-bold text-center mb-10 md:mb-12"
//       >
//         Designed for every stage of your journey. <br /> Start today, no credit
//         card required.
//       </p>

//       {/* Desktop Layout: Show all pricing cards side by side */}
//       <div className="md:flex hidden  justify-center gap-20 mx-12">
//         {pricingPlans.map((plan, index) => (
//           <div
//             key={index}
//             className={`w-full border border-[#A275DA] rounded-lg p-7 flex flex-col text-center ${
//               plan.title === "Pro"
//                 ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
//                 : "bg-white"
//             }`}
//           >
//             <h2 className="text-2xl font-bold font-albert text-left mb-4">
//               {plan.title}
//             </h2>
//             <p className="text-lg font-bold font-albert text-left mb-4">
//               {plan.price}
//             </p>
//             <p className="font-albert font-light text-sm mb-7 text-left">
//               {plan.description}
//             </p>
//             <ul className="mb-6 space-y-2">
//               {plan.features.map((feature, i) => (
//                 <li
//                   key={i}
//                   className="flex items-center text-black text-sm font-albert font-normal text-left"
//                 >
//                   <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//             <div
//               className={`rounded-xl flex justify-center items-center px-2 py-3 ${
//                 plan.title === "Pro"
//                   ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
//                   : ""
//               }`}
//               style={{
//                 boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
//               }}
//             >
//               <a href={plan.buttonLink}>
//                 <p
//                   className={`text-lg font-bold font-albert ${
//                     plan.title === "Pro"
//                       ? "text-white"
//                       : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
//                   }`}
//                 >
//                   {plan.buttonText}
//                 </p>
//               </a>
//             </div>
//             <p className="text-left italic text-xs font-albert font-normal mt-5">
//               * applicable taxes
//             </p>
//           </div>
//         ))}
//       </div>

//       <PricingMobile />
//     </div>
//   );
// };

// export default PriceList;

import React, { useState, useEffect } from "react";
import client from "../../sanityClient";
import tick from "../../assets/tick.png";
import PricingMobile from "./PricingMobile";

const PriceList = () => {
  const [pricingPlans, setPricingPlans] = useState([]);

  useEffect(() => {
    const fetchPricingPlans = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "pricingPlan"] | order(_createdAt asc)`
        );
        setPricingPlans(data);
      } catch (error) {
        console.error("Error fetching pricing plans:", error);
      }
    };

    fetchPricingPlans();
  }, []);

  if (!pricingPlans.length) {
    return <p>Loading...</p>;
  }

  return (
    <div className="flex flex-col items-center md:px-6 md:py-10 mx-5">
      <h1 className="md:mb-6 mb-3 md:text-4xl text-xl font-bold">
        From zero to IPO
      </h1>
      <p
        style={{
          color: "transparent",
          background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        className="md:text-2xl text-sm font-bold text-center mb-10 md:mb-12"
      >
        Designed for every stage of your journey. <br /> Start today, no credit
        card required.
      </p>

      {/* Desktop Layout: Show all pricing cards side by side */}
      <div className="md:flex hidden justify-center gap-10 mx-10 w-full">
        {pricingPlans.map((plan, index) => (
          <div
            key={plan._id || index}
            className={`w-full border border-[#A275DA] rounded-lg p-6 flex flex-col text-center ${
              plan.highlight
                ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
                : "bg-white"
            }`}
          >
            <h2 className="text-2xl font-bold font-albert text-left mb-4">
              {plan.title}
            </h2>
            <p className="text-lg font-bold font-albert text-left mb-4">
              {plan.price}
            </p>
            <p className="font-albert font-light text-sm mb-7 text-left">
              {plan.description}
            </p>
            <ul className="mb-6 space-y-2">
              {plan.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-center text-black text-sm font-albert font-normal text-left"
                >
                  <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
            <div
              className={`rounded-xl flex justify-center items-center px-2 py-3 ${
                plan.highlight
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                  : ""
              }`}
              style={{
                boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
              }}
            >
              <a href={plan.buttonLink}>
                <p
                  className={`text-lg font-bold font-albert ${
                    plan.highlight
                      ? "text-white"
                      : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
                  }`}
                >
                  {plan.buttonText}
                </p>
              </a>
            </div>
            <p className="text-left italic text-xs font-albert font-normal mt-5">
              * applicable taxes
            </p>
          </div>
        ))}
      </div>

      <PricingMobile />
    </div>
  );
};

export default PriceList;
