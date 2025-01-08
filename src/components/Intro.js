// import React from "react";

// const Intro = () => {
//   return (
//     <div className="">
//       <h1 className="md:text-7xl text-4xl font-albert font-bold text-center bg-clip-text text-transparent bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA]">
//         The Startup Kit
//       </h1>

//       <p className="text-center font-medium md:mt-4 mt-4 md:text-xl text-[10px] font-albert text-black">
//         The StartUp
//         <span className="text-[#6927D2]">Kit is an all-inclusive </span>
//         solution designed to take your startup from concept to market in a
//         <span className="text-[#6927D2]">
//           streamlined, <br className="hidden md:inline" /> efficient, and
//           cost-effective manner.
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Intro;

import React, { useEffect, useState } from "react";
import client from "../../src/sanityClient";

const Intro = () => {
  const [introContent, setIntroContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "intro"][0]{
          title,
          description,
          highlightedText
        }`
      )
      .then((data) => setIntroContent(data))
      .catch(console.error);
  }, []);

  if (!introContent) return <p>Loading...</p>;

  return (
    <div className=" flex justify-center items-center flex-col mx-24">
      <h1 className="md:text-7xl text-4xl font-albert font-bold text-center bg-clip-text text-transparent bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA]">
        {introContent.title}
      </h1>

      <p className="text-center font-medium md:mt-4 mt-4 md:text-xl text-[10px] font-albert text-black">
        {introContent.description}
        <span className="text-[#6927D2]">{introContent.highlightedText}</span>
      </p>
    </div>
  );
};

export default Intro;
