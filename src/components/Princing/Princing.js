// import React from "react";
// import cash from "../../assets/paylater-icon.png";
// import PricingTable from "./PrincingTable";
// import PricingPlans from "./PricingPlans";
// import TechKit from "./TechKit";

// const Princing = () => {
//   return (
//     <div className="md:mt-52 mt-28">
//       <div className="flex justify-center items-center flex-col mx-10">
//         <p className="font-bold text-center text-xl  font-albert md:text-4xl md:mb-4 mb-3">
//           We have got a Plans for you
//         </p>
//         <p
//           className="md:text-2xl text-sm font-albert font-bold text-center"
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           Choose the perfect plan to bring your MVP to life in just 15 days.
//         </p>
//       </div>
//       <div className="mt-10 md:flex justify-center items-center hidden">
//         <div class="rounded-[7.5px] w-56 border-[0.75px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA] shadow-[0px_3px_18px_rgba(0,0,0,0.25)] backdrop-blur-[6px]">
//           <div className="md:flex items-center gap-2 py-2 ">
//             <img src={cash} className="w-10 h-10" />
//             <p className="text-sm font-albert text-white font-medium">
//               Develop now Paylater
//             </p>
//           </div>
//         </div>
//       </div>
//       <PricingPlans />
//       <PricingTable />
//       {/* <TechKit /> */}
//     </div>
//   );
// };

// export default Princing;

import React, { useEffect, useState } from "react";
import cash from "../../assets/paylater-icon.png";
import client from "../../sanityClient"; // Import your Sanity client
import PricingPlans from "./PricingPlans";
import PricingTable from "./PrincingTable";
const Princing = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    // Fetch content from Sanity
    client
      .fetch(
        `*[_type == "pricingPage"][0]{
          title,
          subtitle,
          payLaterText
        }`
      )
      .then((data) => setContent(data))
      .catch(console.error);
  }, []);

  if (!content) return <p></p>;

  return (
    <div className="md:mt-52 mt-28">
      <div className="flex justify-center items-center flex-col mx-10">
        <p className="font-bold text-center text-xl font-albert md:text-4xl md:mb-4 mb-3">
          {content.title}
        </p>
        <p
          className="md:text-2xl text-sm font-albert font-bold text-center"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {content.subtitle}
        </p>
      </div>
      <div className="mt-10 md:flex justify-center items-center hidden">
        <div className="rounded-[7.5px] w-56 border-[0.75px] border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA] shadow-[0px_3px_18px_rgba(0,0,0,0.25)] backdrop-blur-[6px]">
          <div className="md:flex items-center gap-2 py-2">
            <img src={cash} className="w-10 h-10" alt="Pay Later" />
            <p className="text-sm font-albert text-white font-medium">
              {content.payLaterText}
            </p>
          </div>
        </div>
      </div>
      <PricingPlans />
      <PricingTable />
    </div>
  );
};

export default Princing;
