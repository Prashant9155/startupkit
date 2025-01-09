// import React, { useState } from "react";
// import techKit from "../../assets/techKit.png";
// import socialKit from "../../assets/socialKit.png";
// import brandKit from "../../assets/brandKit.png";
// import check from "../../assets/check.png";
// import topLogo from "../../assets/topLogo.png";
// import leftLogo from "../../assets/leftLogo.png";
// import dashboardImage from "../../assets/dashboardImage.png";
// import websiteImage from "../../assets/websiteImage.png";
// import appImage from "../../assets/appImg.png";
// import brandKitImage from "../../assets/brandKitImage.png";

// const StartUpKit = () => {
//   const kits = [
//     {
//       title: "Tech Kit",
//       logo: techKit,
//       description: "Build Smart, Launch Fast",
//       details:
//         "Fully-functional User App, Admin Dashboard, and Service Provider Module designed for scalability. Fully-functional User App, Admin Dashboard, and Service Provider Module.",
//       offering: [
//         {
//           title: "App Development",
//           description:
//             "Fully-Functional User App, Admin Dashboard, and Service Provider Module designed for scalability.",
//         },
//         {
//           title: "Website Development",
//           description:
//             "CMS-based Landing Pages, Business Websites, and E-commerce Platform tailored for growth.",
//         },
//         {
//           title: "Admin Dashboards",
//           description:
//             "Centralized dashboards for seamless data management, analytics, and operational control.",
//         },
//         {
//           title: "SaaS Platforms",
//           description:
//             "Subscription-ready, scalable SaaS products with secure-cloud integration.",
//         },
//         {
//           title: "Post-Launch Support",
//           description:
//             "3 months of free tech support for troubleshooting and updates.",
//         },
//       ],
//       thirdColumnContent: "Tech Kit content for third column", // Add your third column content here
//     },
//     {
//       title: "Brand Kit",
//       logo: brandKit,
//       description: "Empowering Startups, Identity",
//       details:
//         "Fully-functional User App, Admin Dashboard, and Service Provider Module designed for scalability. Fully-functional User App, Admin Dashboard, and Service Provider Module.",
//       offering: [
//         {
//           title: "Branding and Identity Design",
//           description:
//             "Custom logos, color schemes, typography, and brand guidelines.",
//         },
//         {
//           title: "Website Development",
//           description:
//             "CMS-based Landing Pages, Business Websites, and E-commerce Platform tailored for growth.",
//         },
//         {
//           title: "Admin Dashboards",
//           description:
//             "Centralized dashboards for seamless data management, analytics, and operational control.",
//         },
//         {
//           title: "SaaS Platforms",
//           description:
//             "Subscription-ready, scalable SaaS products with secure-cloud integration.",
//         },
//         {
//           title: "Post-Launch Support",
//           description:
//             "3 months of free tech support for troubleshooting and updates.",
//         },
//       ],
//       thirdColumnContent: "Brand Kit content for third column", // Add your third column content here
//     },
//     {
//       title: "Social Kit",
//       logo: socialKit,
//       description: "Boost Your Digital Presence",
//       details:
//         "Fully-functional User App, Admin Dashboard, and Service Provider Module designed for scalability. Fully-functional User App, Admin Dashboard, and Service Provider Module.",
//       offering: [
//         {
//           title: "Social Media Strategy",
//           description:
//             "Tailored social media campaigns, strategy, and content planning.",
//         },
//         {
//           title: "Website Development",
//           description:
//             "CMS-based Landing Pages, Business Websites, and E-commerce Platform tailored for growth.",
//         },
//         {
//           title: "Admin Dashboards",
//           description:
//             "Centralized dashboards for seamless data management, analytics, and operational control.",
//         },
//         {
//           title: "SaaS Platforms",
//           description:
//             "Subscription-ready, scalable SaaS products with secure-cloud integration.",
//         },
//         {
//           title: "Post-Launch Support",
//           description:
//             "3 months of free tech support for troubleshooting and updates.",
//         },
//       ],
//       thirdColumnContent: "Social Kit content for third column", // Add your third column content here
//     },
//   ];

//   const [activeKit, setActiveKit] = useState(kits[0]);

//   const handleKitClick = (kit) => {
//     setActiveKit(kit);
//   };

//   return (
//     <div className="md:mx-10 mx-3 md:mt-32 mt-20 mb-36 space-y-16">
//       <div className="text-center flex justify-center items-center flex-col">
//         <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-3 mb-2">
//           Indic StartUp Kit:
//         </h1>
//         <h2 className="md:text-2xl text-center text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
//           Your Complete Solution to Launch, Brand, and Scale
//         </h2>
//       </div>
//       <div className="grid grid-cols-[420px,1fr,1fr] gap-x-7 gap-y-4">
//         {/* First Column */}
//         <div className="space-y-4">
//           {kits.map((kit, index) => (
//             <div
//               key={index}
//               onClick={() => handleKitClick(kit)}
//               style={{
//                 boxShadow: "0px 2px 8px 0px rgba(105, 39, 210, 0.70)",
//                 background:
//                   kit === activeKit
//                     ? "linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%)"
//                     : "transparent", // Ensure gradient applies when active
//               }}
//               className={`px-5 py-5 rounded-lg text-black group cursor-pointer transition-all duration-300`}
//             >
//               <img src={kit.logo} className="w-auto h-8 mb-3" />
//               <div className="flex items-center">
//                 <h3
//                   style={{
//                     color: "transparent",
//                     background:
//                       "linear-gradient(273deg, #A275DA 22.96%, #4141FA 89.97%)",
//                     backgroundClip: "text",
//                     WebkitBackgroundClip: "text",
//                     WebkitTextFillColor: "transparent",
//                   }}
//                   className="text-2xl font-albert font-bold mr-1"
//                 >
//                   {kit.title}:
//                 </h3>
//                 <h3 className="text-lg font-medium font-albert">
//                   {kit.description}
//                 </h3>
//               </div>

//               <p className="text-sm font-normal mt-4 font-albert leading-7">
//                 {kit.details}
//               </p>
//             </div>
//           ))}
//         </div>
//         {/* Second Column */}
//         <div className="bg-[#EFF0E9] rounded-lg px-7 py-7">
//           <h3 className="text-lg font-albert mb-6 text-[#6927D2] font-medium">
//             Our Offerings
//           </h3>
//           <ul className="space-y-5">
//             {activeKit.offering.map((offering, index) => (
//               <li key={index}>
//                 <div className="flex flex-col">
//                   <div className="flex space-x-5 items-center">
//                     <img src={check} className="w-5 h-6" />
//                     <h4 className="text-lg font-semibold font-albert mb-2">
//                       {offering.title}
//                     </h4>
//                   </div>

//                   <p className="text-sm md:ml-10 font-albert leading-6">
//                     {offering.description}
//                   </p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//         {/* Third Column */}
//         <div className="bg-[#EFF0E9] rounded-lg relative flex justify-center items-center p-5">
//           {activeKit.title === "Tech Kit" && (
//             <div
//               className="absolute top-[-20px] left-[0rem] w-[200px] h-[150px]"
//               style={{
//                 backgroundImage: `url(${topLogo})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//               }}
//             ></div>
//           )}

//           {/* Left logo */}
//           {activeKit.title === "Tech Kit" && (
//             <div
//               className="absolute top-[60px] right-[-40px] w-[150px] h-[150px] rounded-full"
//               style={{
//                 backgroundImage: `url(${leftLogo})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//               }}
//             ></div>
//           )}

//           {/* Main content */}
//           <div className="relative flex flex-col items-center">
//             {activeKit.title === "Tech Kit" && (
//               <div className="relative">
//                 <img
//                   src={dashboardImage}
//                   alt="Dashboard"
//                   className="rounded-lg w-[300px] h-[243px]"
//                 />
//                 <span className="absolute top-[-20px] left-[50%] translate-x-[-50%] text-black text-sm font-semibold">
//                   Dashboard
//                 </span>
//               </div>
//             )}

//             {activeKit.title === "Tech Kit" && (
//               <div className="relative w-full">
//                 <div className="absolute top-[50%] left-[20%] translate-x-[-50%] translate-y-[-50%]">
//                   <img
//                     src={appImage}
//                     alt="App"
//                     className="rounded-lg w-16 h-32 z-[10]"
//                   />
//                   <span className="absolute top-[100%] left-[50%] translate-x-[-50%] mt-2 text-black text-sm font-semibold">
//                     App
//                   </span>
//                 </div>

//                 <div className="absolute top-[50%] w-[206px] left-[70%] translate-x-[-50%] translate-y-[-50%]">
//                   <img
//                     src={websiteImage}
//                     alt="Website"
//                     className="w-[200px] h-[147px] z-[10]"
//                   />
//                 </div>
//               </div>
//             )}

//             {activeKit.title === "Brand Kit" && (
//               <div className="">
//                 <div className="mt-2">
//                   <img
//                     src={brandKitImage}
//                     alt="Brand Kit Special Features"
//                     className="mx-auto"
//                   />
//                 </div>
//               </div>
//             )}

//             {activeKit.title === "Social Kit" && (
//               <div className="">
//                 <div className="mt-2">
//                   <img
//                     src={brandKitImage}
//                     alt="Brand Kit Special Features"
//                     className="mx-auto"
//                   />
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StartUpKit;

import React, { useState, useEffect } from "react";
import sanityClient from "@sanity/client"; // Sanity Client import

// Images (unchanged)
import techKit from "../../assets/techKit.png";
import socialKit from "../../assets/socialKit.png";
import brandKit from "../../assets/brandKit.png";
import check from "../../assets/check.png";
import topLogo from "../../assets/topLogo.png";
import leftLogo from "../../assets/leftLogo.png";
import dashboardImage from "../../assets/dashboardImage.png";
import websiteImage from "../../assets/websiteImage.png";
import appImage from "../../assets/appImg.png";
import brandKitImage from "../../assets/brandKitImage.png";
import client from "../../sanityClient";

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
    <div className="md:mx-10 mx-3 md:mt-32 mt-20 mb-36 space-y-16">
      <div className="text-center flex justify-center items-center flex-col">
        <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-3 mb-2">
          Indic StartUp Kit:
        </h1>
        <h2 className="md:text-2xl text-center text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
          Your Complete Solution to Launch, Brand, and Scale
        </h2>
      </div>
      <div className="grid grid-cols-[420px,1fr,1fr] gap-x-7 gap-y-4">
        {/* First Column */}
        <div className="space-y-4">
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
              className={`px-5 py-5 rounded-lg text-black group cursor-pointer transition-all duration-300`}
            >
              <img src={kit.logo} className="w-auto h-8 mb-3" />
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
                  className="text-2xl font-albert font-bold mr-1"
                >
                  {kit.title}:
                </h3>
                <h3 className="text-lg font-medium font-albert">
                  {kit.description}
                </h3>
              </div>

              <p className="text-sm font-normal mt-4 font-albert leading-7">
                {kit.details}
              </p>
            </div>
          ))}
        </div>
        {/* Second Column */}
        <div className="bg-[#EFF0E9] rounded-lg px-7 py-7">
          <h3 className="text-lg font-albert mb-6 text-[#6927D2] font-medium">
            Our Offerings
          </h3>
          <ul className="space-y-5">
            {activeKit.offering.map((offering, index) => (
              <li key={index}>
                <div className="flex flex-col">
                  <div className="flex space-x-5 items-center">
                    <img src={check} className="w-5 h-6" />
                    <h4 className="text-lg font-semibold font-albert mb-2">
                      {offering.title}
                    </h4>
                  </div>

                  <p className="text-sm md:ml-10 font-albert leading-6">
                    {offering.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* Third Column */}
        <div className="bg-[#EFF0E9] rounded-lg relative flex justify-center items-center p-5">
          {activeKit.title === "Tech Kit" && (
            <div
              className="absolute top-[-20px] left-[0rem] w-[200px] h-[150px]"
              style={{
                backgroundImage: `url(${topLogo})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          )}

          {/* Left logo */}
          {activeKit.title === "Tech Kit" && (
            <div
              className="absolute top-[60px] right-[-40px] w-[150px] h-[150px] rounded-full"
              style={{
                backgroundImage: `url(${leftLogo})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          )}

          {/* Main content */}
          <div className="relative flex flex-col items-center">
            {activeKit.title === "Tech Kit" && (
              <div className="relative">
                <img
                  src={dashboardImage}
                  alt="Dashboard"
                  className="rounded-lg w-[300px] h-[243px]"
                />
                <span className="absolute top-[-20px] left-[50%] translate-x-[-50%] text-black text-sm font-semibold">
                  Dashboard
                </span>
              </div>
            )}

            {activeKit.title === "Tech Kit" && (
              <div className="relative w-full">
                <div className="absolute top-[50%] left-[20%] translate-x-[-50%] translate-y-[-50%]">
                  <img
                    src={appImage}
                    alt="App"
                    className="rounded-lg w-16 h-32 z-[10]"
                  />
                  <span className="absolute top-[100%] left-[50%] translate-x-[-50%] mt-2 text-black text-sm font-semibold">
                    App
                  </span>
                </div>

                <div className="absolute top-[50%] w-[206px] left-[70%] translate-x-[-50%] translate-y-[-50%]">
                  <img
                    src={websiteImage}
                    alt="Website"
                    className="w-[200px] h-[147px] z-[10]"
                  />
                </div>
              </div>
            )}

            {activeKit.title === "Brand Kit" && (
              <div className="mt-2">
                <img
                  src={brandKitImage}
                  alt="Brand Kit Special Features"
                  className="mx-auto"
                />
              </div>
            )}

            {activeKit.title === "Social Kit" && (
              <div className="mt-2">
                <img
                  src={brandKitImage}
                  alt="Social Kit Special Features"
                  className="mx-auto"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartUpKit;
