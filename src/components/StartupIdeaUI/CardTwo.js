// import React from "react";

// const CardTwo = () => {
//   return (
//     <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end mb-16 md:mb-3 ">
//       <div
//         className="absolute top-0 left-0 w-full h-full  grid grid-cols-2 grid-rows-2 rounded-3xl "
//         style={{
//           background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//           opacity: 0.3,
//           boxShadow: "inset 0px 4px 50px 0px #FFF",
//           backdropFilter: "blur(5px)",
//         }}
//       >
//         <div className=""></div>
//         <div className="bg-white rounded-bl-3xl "></div>
//         <div className=""></div>
//         <div className=""></div>
//       </div>

//       <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
//         <div></div>
//         <div></div>

//         <div className="col-span-2 flex flex-col justify-center items-start md:items-center px-2 pt-3">
//           <h2 className="text-center uppercase font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
//             mvp <br className="hidden md:block" /> problem
//           </h2>
//           <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
//             Facing budget constraints and <br /> don’t want to pay everything?
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CardTwo;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { PortableText } from "@portabletext/react";

const CardTwo = () => {
  const [cardContent, setCardContent] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "reliableTech"]')
      .then((data) => {
        if (data && data.length > 0) {
          setCardContent(data[0]);
        }
      })
      .catch(console.error);
  }, []);

  if (!cardContent) return <div>Loading...</div>; // Show loading state while data is being fetched

  return (
    <div className="relative w-40 h-36 md:w-[328px] md:h-56 p-6 flex flex-col justify-end mb-16 md:mb-3">
      <div
        className="absolute top-0 left-0 w-full h-full grid grid-cols-2 grid-rows-2 rounded-3xl"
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
            <PortableText value={cardContent.title} />
          </h2>
          <p className="text-center font-albert font-medium text-black md:text-xs text-[8px]">
            <PortableText value={cardContent.description} />
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardTwo;
