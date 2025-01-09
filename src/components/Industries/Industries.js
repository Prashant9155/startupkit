// import React from "react";
// import Marquee from "react-fast-marquee";

// const industries = [
//   "FINTECH",
//   "GOVERNMENT",
//   "HEALTHCARE",
//   "ENERGY",
//   "AGRICULTURE",
// ];

// const Industries = () => {
//   return (
//     <div>
//       <div className="flex flex-col justify-center items-center mx-8 md:mx-0">
//         <h1 className="md:mb-4 mb-3 md:text-4xl text-xl font-albert font-bold">
//           Industries
//         </h1>
//         <h2
//           className="font-bold md:text-2xl text-sm font-albert md:mb-20 mb-10 text-center"
//           style={{
//             color: "transparent",
//             background: " linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           Game-changing solutions tailored for every sector
//         </h2>
//       </div>

//       <div className="md:flex hidden  justify-center items-center md:space-x-16 space-x-7 mb-36 ">
//         {industries.map((industry, index) => (
//           <div
//             key={index}
//             style={{
//               background: "rgba(105, 39, 210, 0.80)",
//               boxShadow: "-4px 4px 10px 0px rgba(105, 39, 210, 0.62)",
//             }}
//             className=" text-white md:py-6 py-4 md:px-10 px-7 rounded-tr-3xl rounded-bl-3xl  text-center font-bold md:text-base text-sm"
//           >
//             {industry}
//           </div>
//         ))}
//       </div>

//       <div className="md:hidden block">
//         <Marquee
//           gradient={false}
//           speed={70}
//           loop={0}
//           pauseOnHover={true}
//           className="mb-20  "
//         >
//           {industries.map((industry, index) => (
//             <div
//               key={index}
//               style={{
//                 background: "rgba(105, 39, 210, 0.80)",
//                 boxShadow: "-4px 4px 10px 0px rgba(105, 39, 210, 0.62)",
//               }}
//               className=" mb-3 mx-7  text-white md:py-6 py-4 md:px-10 px-7 rounded-tr-3xl rounded-bl-3xl  text-center font-bold md:text-base text-sm"
//             >
//               {industry}
//             </div>
//           ))}
//         </Marquee>
//       </div>
//     </div>
//   );
// };

// export default Industries;

import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import client from "../../sanityClient";

const Industries = () => {
  const [industries, setIndustries] = useState([]);

  // Fetch industries from Sanity
  useEffect(() => {
    client
      .fetch('*[_type == "industry"] | order(order asc) { title }')
      .then((data) => setIndustries(data.map((item) => item.title)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <div className="flex flex-col justify-center items-center mx-8 md:mx-0">
        <h1 className="md:mb-4 mb-3 md:text-4xl text-xl font-albert font-bold">
          Industries
        </h1>
        <h2
          className="font-bold md:text-2xl text-sm font-albert md:mb-20 mb-10 text-center"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Game-changing solutions tailored for every sector
        </h2>
      </div>

      {/* Desktop View */}
      <div className="md:flex hidden justify-center items-center md:space-x-16 space-x-7 mb-36">
        {industries.map((industry, index) => (
          <div
            key={index}
            style={{
              background: "rgba(105, 39, 210, 0.80)",
              boxShadow: "-4px 4px 10px 0px rgba(105, 39, 210, 0.62)",
            }}
            className="text-white md:py-4 py-4 md:px-12 px-7 rounded-tr-3xl rounded-bl-3xl text-center font-bold md:text-base text-sm"
          >
            {industry}
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden block">
        <Marquee
          gradient={false}
          speed={70}
          loop={0}
          pauseOnHover={true}
          className="mb-20"
        >
          {industries.map((industry, index) => (
            <div
              key={index}
              style={{
                background: "rgba(105, 39, 210, 0.80)",
                boxShadow: "-4px 4px 10px 0px rgba(105, 39, 210, 0.62)",
              }}
              className="mb-3 mx-7 text-white md:py-6 py-4 md:px-10 px-7 rounded-tr-3xl rounded-bl-3xl text-center font-bold md:text-base text-sm"
            >
              {industry}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Industries;
