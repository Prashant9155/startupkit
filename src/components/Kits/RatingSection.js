// import React from "react";
// import reviewStar from "../../assets/reviewStar.png";
// const RatingSection = () => {
//   return (
//     <div>
//       <div className="md:mt-8 mt-1 text-center">
//         <div className="flex items-center justify-center md:mb-4 mb-2 space-x-8">
//           <div>
//             <p className="text-2xl font-bold text-black flex items-center space-x-2">
//               <span className="font-bold font-albert md:text-2xl text-lg">
//                 4.8
//               </span>
//               <span>
//                 <img src={reviewStar} className="w-4 h-4 md:w-5 md:h-5" />
//               </span>
//             </p>
//             <p className="font-albert font-normal text-left mt-2 md:text-sm text-xs">
//               Rating
//             </p>
//           </div>
//           <div className="flex flex-col items-start space-y-2">
//             <div className="flex items-center space-x-4">
//               <p className="md:text-2xl text-lg font-bold text-black font-albert">
//                 25+
//               </p>
//               <div className="flex items-center">
//                 <div className="relative flex">
//                   <img
//                     src="https://ui-avatars.com/api/?name=John+Doe&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white"
//                     style={{ zIndex: 3 }}
//                   />
//                   <img
//                     src="https://ui-avatars.com/api/?name=Jane+Boe&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white absolute left-5"
//                     style={{ zIndex: 2 }}
//                   />
//                   <img
//                     src="https://ui-avatars.com/api/?name=Smith+Lee&size=24"
//                     alt="avatar"
//                     className="w-7 h-7 rounded-full border-2 border-white absolute left-10"
//                     style={{ zIndex: 1 }}
//                   />
//                 </div>
//               </div>
//             </div>
//             <p className=" md:text-sm text-xs font-normal font-albert">
//               Satisfied Start-Ups
//             </p>
//           </div>
//         </div>
//         <button
//           className="bg-black rounded-lg text-white md:px-6 px-4 md:py-3 py-2 md:text-base text-xs font-albert font-semibold"
//           style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
//         >
//           Count Me In — Let’s Talk
//         </button>
//       </div>
//     </div>
//   );
// };

// export default RatingSection;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import reviewStar from "../../assets/reviewStar.png";
import imageUrlBuilder from "@sanity/image-url";
import { useNavigate } from "react-router-dom";

// Initialize the image URL builder with your Sanity client
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}

const RatingSection = () => {
  const [ratingData, setRatingData] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    // Fetch the rating data from Sanity
    client
      .fetch('*[_type == "ratingSection"][0]') // Adjust the query as per your schema
      .then((data) => setRatingData(data))
      .catch(console.error);
  }, []);

  if (!ratingData) return <div></div>; // Show loading state while fetching data

  return (
    <div>
      <div className="md:mt-8 mt-1 text-center">
        <div className="flex items-center justify-center md:mb-4 mb-5 space-x-8">
          <div>
            <p className="text-2xl font-bold text-black flex items-center space-x-2">
              <span className="font-bold font-albert md:text-2xl text-lg">
                {ratingData.rating}
              </span>
              <span>
                <img src={reviewStar} className="w-4 h-4 md:w-5 md:h-5" />
              </span>
            </p>
            <p className="font-albert font-normal text-left mt-2 md:text-sm text-xs">
              Rating
            </p>
          </div>
          <div className="flex flex-col items-start space-y-2">
            <div className="flex items-center space-x-4">
              <p className="md:text-2xl text-lg font-bold text-black font-albert">
                {ratingData.numReviews}+
              </p>
              <div className="flex items-center">
                <div className="relative flex">
                  {ratingData.reviewers.map((reviewer, index) => (
                    <img
                      key={index}
                      src={urlFor(reviewer.avatar.asset).width(50).url()} // Use urlFor to get image URL
                      alt={`avatar-${index}`}
                      className="w-7 h-7 rounded-full border-2 border-white"
                      style={{
                        zIndex: ratingData.reviewers.length - index, // For layering the avatars
                        left: `${index * 10}px`, // Offset for stacking avatars
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="md:text-sm text-xs font-normal font-albert">
              Satisfied Start-Ups
            </p>
          </div>
        </div>
        <button
          className="bg-black rounded-lg text-white md:px-6 px-4 md:py-3 py-2 md:text-base text-xs font-albert font-semibold"
          style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
          onClick={() => navigate("/contact")}
        >
          {ratingData.buttonText}
        </button>
      </div>
    </div>
  );
};

export default RatingSection;
