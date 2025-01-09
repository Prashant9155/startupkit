import React from "react";
import questionImage from "../../assets/question.png";
import womanImage from "../../assets/bg.png";

const StartupIdeaUI = () => {
  return (
    <div className="flex flex-col md:mx-20 mx-3">
      {/* Heading Section */}
      <div className="text-center md:mb-20 mb-8">
        <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-4 mb-2">
          Hey!
        </h1>
        <p
          className="md:text-2xl text-sm font-bold font-albert"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Struggling to Bring Your Startup Idea to Life?
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between lg:space-x-12">
        {/* Left Image */}
        <div className="relative mb-12 lg:mb-0">
          <img
            src={womanImage}
            alt="Woman holding a chart"
            className="w-40 h-52 md:w-60 md:h-[300px] rounded-lg"
          />
        </div>

        <div className="relative flex flex-col items-center">
          <div className="grid grid-cols-2 gap-5 lg:gap-8">
            <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end">
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                <div className="bg-white rounded-br-3xl  "></div>
                <div className="rounded-tl-3xl"></div>
                <div className=" rounded- "></div>
                <div className=""></div>
              </div>

              <div className="absolute bottom-[1.2rem]  left-0 w-full  grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                <div className="col-span-2 flex  md:pt-0  flex-col justify-center md:items-center items-end px-2 pt-3 ">
                  <h2 className="text-center  uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
                    Budget <br className="hidden md:block" /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>

            <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end mb-16 md:mb-3 ">
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                <div className=""></div>
                <div className="bg-white rounded-bl-3xl "></div>
                <div className=""></div>
                <div className=""></div>
              </div>

              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                <div className="col-span-2 flex flex-col justify-center items-start md:items-center px-2 pt-3">
                  <h2 className="text-center uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
                    mvp <br className="hidden md:block" /> problem
                  </h2>
                  <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
            <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end">
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                <div className="bg-white rounded-br-3xl "></div>
                <div className=""></div>
                <div className=""></div>
                <div className=""></div>
              </div>

              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                <div className="col-span-2 flex flex-col justify-center md:items-center items-end px-2 pt-3">
                  <h2 className="text-center uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
                    Budget <br className="hidden md:block" /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
            <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end">
              <div
                className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
                style={{
                  background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
                  opacity: 0.3,
                  boxShadow: "inset 0px 4px 50px 0px #FFF",
                  backdropFilter: "blur(5px)",
                }}
              >
                <div className=""></div>
                <div className="bg-white rounded-bl-3xl"></div>
                <div className=""></div>
                <div className=""></div>
              </div>

              <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
                <div></div>
                <div></div>

                <div className="col-span-2 flex flex-col justify-center items-start md:items-center px-2 pt-3">
                  <h2 className="text-center uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
                    Budget <br className="hidden md:block" /> Constraint
                  </h2>
                  <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
                    Facing budget constraints and <br /> don’t want to pay
                    everything?
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:mt-12 mt-10 flex mx-10 md:mx-0 ">
            <button
              style={{
                background:
                  "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              }}
              className="text-[10px] md:text-base font-albert font-bold text-white py-3 md:px-6 px-3 rounded-lg  "
            >
              Let’s Solve This Together—Schedule a Free Consultation
            </button>
          </div>
          <img
            src={questionImage}
            alt="Question Mark"
            className="absolute md:top-[15rem] top-[7rem] md:left-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 md:w-40 md:h-60 w-28 h-44"
          />
        </div>
      </div>
    </div>
  );
};

export default StartupIdeaUI;

// import React, { useEffect, useState } from "react";
// import imageUrlBuilder from "@sanity/image-url";
// import questionImage from "../../assets/question.png";
// import client from "../../sanityClient";

// const builder = imageUrlBuilder(client);
// const urlFor = (source) => builder.image(source).url();

// const StartupIdeaUI = () => {
//   const [startupData, setStartupData] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       const data = await client.fetch(`
//         *[_type == "startupIdea"][0] {
//           heading,
//           subHeading,
//           sections[] {
//             image,
//             title,
//             description,
//             gradientColor
//           },
//           ctaText,
//           ctaLink
//         }
//       `);
//       setStartupData(data);
//     };

//     fetchData();
//   }, []);

//   if (!startupData) {
//     return <div></div>;
//   }

//   return (
//     <div className="flex flex-col md:mx-20 mx-3">
//       {/* Heading Section */}
//       <div className="text-center md:mb-20 mb-8">
//         <h1 className="md:text-4xl text-xl font-bold font-albert md:mb-4 mb-2">
//           Hey!
//         </h1>
//         <p
//           className="md:text-2xl text-sm font-bold font-albert"
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           {startupData.subHeading}
//         </p>
//       </div>

//       {/* Main Content */}
//       <div className="flex flex-col lg:flex-row items-center justify-between lg:space-x-12">
//         {/* Left Image */}
//         {/* <div className="relative mb-12 lg:mb-0">
//           <img
//             src={urlFor(startupData.sections[0]?.image).url()}
//             alt="Startup Image"
//             className="w-40 h-52 md:w-60 md:h-[300px] rounded-lg"
//           />
//         </div> */}

//         <div className="relative flex flex-col items-center">
//           <div className="grid grid-cols-2 gap-5 lg:gap-8">
//             {startupData.sections.map((section, index) => (
//               <div
//                 key={index}
//                 className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end"
//               >
//                 <div
//                   className="absolute top-0 left-0 w-full h-full grid grid-cols-2 grid-rows-2 rounded-3xl"
//                   style={{
//                     background: `linear-gradient(0deg, ${section.gradientColor} 0%, #4141FA 100%)`,
//                     opacity: 0.3,
//                     boxShadow: "inset 0px 4px 50px 0px #FFF",
//                     backdropFilter: "blur(5px)",
//                   }}
//                 >
//                   <div className="bg-white rounded-br-3xl"></div>
//                   <div className="rounded-tl-3xl"></div>
//                 </div>

//                 <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
//                   <div></div>
//                   <div></div>

//                   <div className="col-span-2 flex flex-col justify-center md:items-center items-end px-2 pt-3">
//                     <h2 className="text-center uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
//                       {section.title}
//                     </h2>
//                     <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
//                       {section.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="md:mt-12 mt-10 flex mx-10 md:mx-0">
//             <button
//               style={{
//                 background:
//                   "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
//               }}
//               className="text-[10px] md:text-base font-albert font-bold text-white py-3 md:px-6 px-3 rounded-lg"
//             >
//               {startupData.ctaText}
//             </button>
//           </div>
//           <img
//             src={questionImage}
//             alt="Question Mark"
//             className="absolute md:top-[15rem] top-[7rem] md:left-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 md:w-40 md:h-60 w-28 h-44"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StartupIdeaUI;
