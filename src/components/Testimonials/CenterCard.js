// import React from "react";
// import stuffin from "../../assets/stuffin.png";

// const CenterCard = () => {
//   return (
//     <div>
//       <div className="flex md:text-base  text-xs font-albert gap-9 mb-2">
//         <p className="  font-bold">Name</p>
//         <p className="font-normal">Ceo and Founder Juno</p>
//       </div>
//       <div className="flex gap-1 items-center">
//         <img src={stuffin} className="md:w-5 h-7" />
//         <p className="text-xs font-extrabold font-montserrat mr-3">Stuffin</p>
//         <p className="font-normal md:text-base text-xs">Ceo and Founder Juno</p>
//       </div>
//       <div className="">
//         <div className="bg-[#D9D9D9] md:w-[380px] w-full h-[299px] md:my-7 my-4 md:h-[241px] pt-7  rounded-xl"></div>
//       </div>
//       <p className="md:text-sm text-xs font-albert font-normal  mb-8">
//         You can have an AI Writting Assistant, trained to write killer Tweets
//         and replies, in your tone of voice, that also knows{" "}
//       </p>
//       <div className="md:flex justify-center items-start hidden ">
//         <button className="bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4">
//           Book a Demo
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CenterCard;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Sanity client import

const CenterCard = () => {
  const [content, setContent] = useState(null);

  // Fetch content from Sanity
  useEffect(() => {
    client
      .fetch(
        `*[_type == "centerCard"][0]{
          name,
          title,
          profileImage{
            asset->{
              _id,
              url
            }
          },
          companyImage{
            asset->{
              _id,
              url
            }
          },
          description,
          buttonText
        }`
      )
      .then((data) => setContent(data))
      .catch(console.error);
  }, []);

  if (!content) return <p>Loading...</p>;

  return (
    <div>
      {/* Profile Section */}
      <div className="flex md:text-base text-xs font-albert gap-9 mb-2">
        <p className="font-bold">{content.name}</p>
        <p className="font-normal">{content.title}</p>
      </div>

      {/* Profile Image */}
      <div className="flex gap-1 items-center">
        <img
          src={content.profileImage?.asset.url}
          alt={content.name}
          className="md:w-20 h-7"
        />
        {/* <p className="text-xs font-extrabold font-montserrat mr-3">
          {content.name}
        </p> */}
        <p className="font-normal md:text-base text-xs">{content.title}</p>
      </div>

      {/* Company Image */}
      <div className="md:w-[380px] w-full h-[299px] md:my-7 my-4 md:h-[241px] pt-7 rounded-xl">
        <img
          src={content.companyImage?.asset.url}
          alt="Company"
          className="md:w-full h-full"
        />
      </div>

      {/* Description */}
      <p className="md:text-sm text-xs font-albert font-normal mb-8">
        {content.description}
      </p>

      {/* Button */}
      <div className="md:flex justify-center items-start hidden">
        <button className="bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4">
          {content.buttonText}
        </button>
      </div>
    </div>
  );
};

export default CenterCard;
