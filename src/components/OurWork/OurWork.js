// import React, { useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import elem1 from "../../assets/elem.png";
// import elem2 from "../../assets/elem.png";
// import elem3 from "../../assets/elem.png";
// import elem4 from "../../assets/elem.png";

// const workData = {
//   title: "Our works",
//   subtitle: "How Indic Startupkit Worked",
//   description: [
//     "Indic Lancers: Crafting Digital Brilliance, Where Innovation Meets Expertise.",
//     "Elevate Your Web, App, And Game Experiences With Our Design Finesse And Deep Tech Solutions. Seamless.",
//   ],
//   partners: ["Stuffin", "Stuff2", "Stuff3", "Stuff5"],
//   content: [
//     {
//       stats: [
//         {
//           number: "100+",
//           description: "Clients including Fortune 500 companies",
//         },
//         { number: "50+", description: "Completed projects with excellence" },
//       ],
//       description:
//         "Partner Stuffin: Driving Innovation and Delivering Excellence.",
//       image: elem1,
//       techStack: ["Figma", "React", "Node.js"],
//     },
//     {
//       stats: [
//         { number: "200+", description: "Products launched successfully" },
//         { number: "80+", description: "Clients globally recognized" },
//       ],
//       description: "Partner Stuff2: Empowering Creativity and Growth.",
//       image: elem2,
//       techStack: ["Angular", "Express.js", "MongoDB"],
//     },
//     {
//       stats: [
//         { number: "300+", description: "Apps developed and deployed" },
//         { number: "120+", description: "Satisfied enterprise clients" },
//       ],
//       description: "Partner Stuff3: Innovating with Precision and Dedication.",
//       image: elem3,
//       techStack: ["Vue.js", "Laravel", "MySQL"],
//     },
//     {
//       stats: [
//         { number: "400+", description: "Games published worldwide" },
//         { number: "150+", description: "Top industry collaborations" },
//       ],
//       description: "Partner Stuff5: Crafting Engaging Experiences Globally.",
//       image: elem4,
//       techStack: ["Unity", "C#", "Blender"],
//     },
//   ],
// };

// const OurWorks = () => {
//   const [activeTab, setActiveTab] = useState(0);

//   const handleTabClick = (index) => {
//     setActiveTab(index);
//   };

//   const sliderSettings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     beforeChange: (_, next) => setActiveTab(next), // Sync slider change with activeTab
//   };

//   const currentContent = workData.content[activeTab];

//   return (
//     <div className="md:mx-24 mx-8">
//       {/* Title Section */}
//       <div>
//         <h1 className="md:text-4xl text-xl font-bold text-black font-albert">
//           {workData.title}
//         </h1>
//         <h2
//           className="md:text-xl text-sm font-bold font-albert md:mt-3 mt-2"
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           {workData.subtitle}
//         </h2>
//         <p className="md:mt-4 mt-5 md:text-xl text-xs font-albert font-normal">
//           {workData.description[0]} <br className="hidden md:block" />
//           <span className="">{workData.description[1]}</span>
//         </p>
//         <button
//           style={{
//             background:
//               "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
//           }}
//           className="md:mt-8 mt-5 py-3 md:w-60 px-3 md:text-sm text-xs font-bold font-albert text-white rounded-lg"
//         >
//           Let’s Solve This Together
//         </button>
//       </div>

//       {/* Mobile Slider */}
//       <div className="block md:hidden mt-9">
//         <Slider {...sliderSettings}>
//           {workData.content.map((content, index) => (
//             <div key={index} className="relative">
//               {/* Stats and Tech Stack for Mobile */}
//               <div className=" space-y-10">
//                 {currentContent.stats.map((stat, index) => (
//                   <div key={index}>
//                     <h3 className="text-2xl font-medium md:mb-4 mb-2">
//                       {stat.number}
//                     </h3>
//                     <p className="text-sm font-albert font-normal">
//                       {stat.description}
//                     </p>
//                   </div>
//                 ))}
//                 <div>
//                   <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
//                   <ul className="flex flex-col">
//                     {currentContent.techStack.map((tech, index) => (
//                       <li key={index} className="py-1 md:px-3 text-xs">
//                         {tech}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//               <div className="relative h-56 w-full mt-9 ">
//                 <img
//                   src={content.image}
//                   alt={`Partner ${workData.partners[index]}`}
//                   className="h-56 w-full rounded-md object-cover "
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.10)] to-[rgba(105,39,210,0.60)] rounded-md"></div>
//               </div>
//               <div className="absolute bottom-4 left-0 right-0 text-left text-base font-albert font-bold text-white px-4">
//                 <p>{content.description}</p>
//                 <p className="text-sm font-medium font-albert">Read more </p>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>

//       {/* Desktop Tabs */}
//       <div className="hidden md:block">
//         <div className="md:mt-12 mt-11 grid grid-cols-1 lg:grid-cols-3 gap-10">
//           {/* Stats Section */}
//           <div className="md:space-y-24 space-y-10">
//             {currentContent.stats.map((stat, index) => (
//               <div key={index}>
//                 <h3 className="text-2xl font-medium mb-4">{stat.number}</h3>
//                 <p className="text-sm font-albert font-normal">
//                   {stat.description}
//                 </p>
//               </div>
//             ))}
//             <div>
//               <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
//               <ul className="flex flex-col text-gray-700">
//                 {currentContent.techStack.map((tech, index) => (
//                   <li key={index} className="py-1 md:px-3 text-xs">
//                     {tech}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Image Section */}
//           <div className="col-span-2 relative group overflow-hidden">
//             <div className="absolute inset-0 bg-gradient-to-t from-purple-700/60 to-black/10 z-10"></div>
//             <img
//               src={currentContent.image}
//               alt={`Partner ${workData.partners[activeTab]}`}
//               className="md:h-full md:w-[834px] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
//             />
//             <div className="absolute bottom-4 left-4 z-20">
//               <p className="text-white font-bold">
//                 {currentContent.description}
//               </p>
//               <p className="text-white opacity-0 group-hover:opacity-100">
//                 Read More ›
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Partners Tabs */}
//         <div className="mt-16 mb-36 flex justify-between">
//           {workData.partners.map((partner, index) => (
//             <div
//               key={index}
//               onClick={() => handleTabClick(index)}
//               className={`cursor-pointer text-lg font-semibold ${
//                 activeTab === index ? "text-[#03736D]" : "text-gray-400"
//               } transition duration-300`}
//             >
//               {partner}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurWorks;

import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import client from "../../sanityClient";

const OurWorks = () => {
  const [workData, setWorkData] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  // Fetch content from Sanity
  useEffect(() => {
    client
      .fetch(
        `*[_type == "ourWorks"][0]{
          title,
          subtitle,
          description,
          partners[] {
            logo { asset->{url} },
            stats,
            description,
            image { asset->{url} },
            techStack
          }
        }`
      )
      .then((data) => setWorkData(data))
      .catch((error) => console.error(error));
  }, []);

  if (!workData) return <p>Loading...</p>;
  if (!workData.partners || workData.partners.length === 0)
    return <p>No partners available.</p>;

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const currentPartner = workData.partners[activeTab];

  return (
    <div className="md:mx-24 mx-8">
      {/* Title Section */}
      <div>
        <h1 className="md:text-4xl text-xl font-bold text-black font-albert">
          {workData.title}
        </h1>
        <h2
          className="md:text-xl text-sm font-bold font-albert md:mt-3 mt-2"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {workData.subtitle}
        </h2>
        <p className="md:mt-4 mt-5 md:text-xl text-xs font-albert font-normal">
          {workData.description}
        </p>
        <button
          style={{
            background:
              "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
          }}
          className="md:mt-8 mt-5 py-3 md:w-60 px-3 md:text-sm text-xs font-bold font-albert text-white rounded-lg"
        >
          Let’s Solve This Together
        </button>
      </div>

      {/* Mobile Slider */}
      <div className="block md:hidden mt-9">
        <Slider {...sliderSettings}>
          {workData.partners.map((partner, index) => (
            <div key={index} className="relative">
              {/* Stats and Tech Stack for Mobile */}
              <div className="space-y-10">
                {partner.stats.map((stat, index) => (
                  <div key={index}>
                    <h3 className="text-2xl font-medium md:mb-4 mb-2">
                      {stat.number}
                    </h3>
                    <p className="text-sm font-albert font-normal">
                      {stat.description}
                    </p>
                  </div>
                ))}
                <div>
                  <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
                  <ul className="flex flex-col">
                    {partner.techStack.map((tech, index) => (
                      <li key={index} className="py-1 md:px-3 text-xs">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative h-56 w-full mt-9">
                <img
                  src={partner.image.asset.url}
                  alt={`Partner ${index}`}
                  className="h-56 w-full rounded-md object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.10)] to-[rgba(105,39,210,0.60)] rounded-md"></div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-left text-base font-albert font-bold text-white px-4">
                <p>{partner.description}</p>
                <p className="text-sm font-medium font-albert">Read more</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Desktop Content */}
      <div className="hidden md:block">
        <div className="md:mt-12 mt-11 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Stats Section */}
          <div className="md:space-y-24 space-y-10 md:pr-40">
            {currentPartner.stats.map((stat, index) => (
              <div key={index}>
                <h3 className="text-2xl font-medium mb-4">{stat.number}</h3>
                <p className="text-sm font-albert font-normal">
                  {stat.description}
                </p>
              </div>
            ))}
            <div>
              <h3 className="font-bold text-xs mb-2">Tech Stack</h3>
              <ul className="flex flex-col text-gray-700">
                {currentPartner.techStack.map((tech, index) => (
                  <li key={index} className="py-1 md:px-3 text-xs">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image Section */}
          {/* Image Section */}
          <div className="col-span-2 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-purple-700/60 to-black/10 z-10"></div>
            <img
              src={currentPartner.image.asset.url}
              alt={`Partner ${currentPartner.name}`}
              className="md:h-full rounded-md md:w-[834px] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute bottom-4 left-4 z-20 transition-all duration-500 ease-in-out group-hover:bottom-12">
              <p className="text-white font-bold">
                {currentPartner.description}
              </p>
              <p className="text-white opacity-0 group-hover:opacity-100">
                Read More ›
              </p>
            </div>
          </div>
        </div>

        {/* Partners Tabs */}
        <div className="mt-16 mb-36 flex justify-between">
          {workData.partners?.map((partner, index) => (
            <div
              key={index}
              onClick={() => handleTabClick(index)}
              className={`cursor-pointer text-lg font-semibold transition duration-300 ${
                activeTab === index ? "text-[#03736D]" : "text-gray-400"
              }`}
            >
              <img
                src={partner.logo.asset.url}
                alt={`Logo of ${partner.name}`}
                className={`h-12 w-full object-cover rounded-full transition duration-300 ${
                  activeTab !== index
                    ? "blur-[0.7px] opacity-60"
                    : "blur-0 opacity-100"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorks;
