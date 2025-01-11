// import React from "react";
// import { useNavigate } from "react-router-dom";
// import customLogo from "../../assets/customLogo.png";

// const CustomPlanCard = () => {
//   const navigate = useNavigate();

//   const handleContactClick = () => {
//     navigate("/contact");
//   };

//   return (
//     <div className="flex flex-col md:flex-row items-center mt-16 md:mt-0 md:gap-20 gap-1 md:mb-36 mb-0 md:px-16 px-3 justify-between  bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg shadow-lg md:py-9 py-6 md:mx-44 mx-8">
//       {/* Left Section: Image */}
//       <div className="flex-shrink-0">
//         <img
//           src={customLogo}
//           alt="Custom Plan"
//           className="md:w-52 md:h-52 object-cover"
//         />
//       </div>

//       {/* Right Section: Text Content */}
//       <div className="flex-grow">
//         <h2 className="md:text-3xl text-2xl font-bold font-albert">
//           Looking for a custom plan?
//         </h2>
//         <p className="md:text-xl text-base text-center md:text-left font-medium font-albert md:mt-6 mt-5">
//           Feels like something is missing in your plan? <br /> Let us know, we
//           will add it.
//         </p>
//         <div className="flex md:block justify-center">
//           <button
//             onClick={handleContactClick}
//             style={{
//               background:
//                 "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
//             }}
//             className="md:mt-6 mt-4 w-60 leading-normal px-4 py-2 font-bold text-white rounded-lg shadow md:text-base text-xs"
//           >
//             Connect with us
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomPlanCard;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../sanityClient"; // Sanity client
import imageUrlBuilder from "@sanity/image-url"; // Image URL builder

// Initialize the image URL builder with the client
const builder = imageUrlBuilder(client);

const CustomPlanCard = () => {
  const [customPlanData, setCustomPlanData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch custom plan data from Sanity
    const query = '*[_type == "customPlanCard"][0]';
    client.fetch(query).then((data) => {
      setCustomPlanData(data);
    });
  }, []);

  const handleContactClick = () => {
    navigate("/contact");
  };

  if (!customPlanData) {
    return <div>Loading...</div>;
  }

  // Generate the image URL using imageUrlBuilder
  const imageUrl = customPlanData.image
    ? builder.image(customPlanData.image).url()
    : "";

  if (!imageUrl) {
    console.error("Image URL is missing");
    return <div>Error: Image not available</div>;
  }

  return (
    <div className="flex flex-col md:flex-row items-center mt-8 md:mt-0 md:gap-20 gap-1 md:mb-36 mb-0 md:px-16 px-3 justify-between bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg shadow-lg md:py-9 py-6 md:mx-44 mx-8">
      {/* Left Section: Image */}
      <div className="flex-shrink-0">
        <img
          src={imageUrl}
          alt="Custom Plan"
          className="md:w-52 md:h-52 object-cover"
        />
      </div>

      {/* Right Section: Text Content */}
      <div className="flex-grow">
        <h2 className="md:text-3xl text-center md:text-left text-xl font-bold font-albert">
          {customPlanData.title}
        </h2>
        <p className="md:text-xl text-base text-center md:text-left font-medium font-albert md:mt-6 mt-5">
          {customPlanData.description}
        </p>
        <div className="flex md:block justify-center">
          <button
            onClick={handleContactClick}
            style={{
              background:
                "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
            }}
            className="md:mt-6 mt-4 w-60 leading-normal px-4 py-2 font-bold text-white rounded-lg shadow md:text-base text-xs"
          >
            {customPlanData.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomPlanCard;
