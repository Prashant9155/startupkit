// import React from "react";
// import profileTwo from "../../assets/profile2.png";
// import smile from "../../assets/smile.png";

// const ProfileTwo = () => {
//   return (
//     <div>
//       {/* Happy Clients Badge */}
//       <div
//         style={{
//           background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
//         }}
//         className="flex  flex-col mt-4 md:mt-0  gap-3  text-white p-3 rounded-lg"
//       >
//         <span className="text-xl">
//           <img src={smile} className="w-6 h-6" />
//         </span>
//         <div>
//           <p className="font-bold text-base font-albert">50+ Happy Clients</p>
//           <p className="text-sm font-normal">with 98% return rate</p>
//         </div>
//       </div>
//       {/* Profile 2 */}
//       <div className="flex flex-col  gap-4 border border-[#A275DA] md:w-56 md:h-[302px] h-[453px] w-full rounded-lg">
//         <div className="text-left p-3">
//           <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
//             Saurabh Siddhartha
//           </h4>
//           <p className="text-sm font-albert font-normal">Founder & CTO</p>
//         </div>
//         <div className="flex items-center justify-center">
//           <img src={profileTwo} alt="Saurabh Siddhartha" className="" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileTwo;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Import Sanity client
import smile from "../../assets/smile.png";

const ProfileTwo = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Fetch ProfileTwo data from Sanity
    client
      .fetch(
        `*[_type == "profileTwo" && name == "Pratyush Anand"][0]{
          name,
          role,
          profileImage {
            asset -> {url}
          },
          happyClientsBadge {
            title,
            description
          }
        }`
      )
      .then((data) => setProfile(data))
      .catch((error) => console.error(error));
  }, []);

  if (!profile) {
    return <p></p>;
  }

  return (
    <div className="flex flex-col-reverse">
      {/* Happy Clients Badge */}
      <div
        style={{
          background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
        }}
        className="flex mb-7 md:mb-0 flex-col mt-4 md:mt-0 gap-3 text-white p-3 rounded-lg "
      >
        <span className="text-xl">
          <img src={smile} className="w-6 h-6" alt="Happy Clients Icon" />
        </span>
        <div>
          <p className="font-bold text-base font-albert">
            {profile.happyClientsBadge.title}
          </p>
          <p className="text-sm font-normal">
            {profile.happyClientsBadge.description}
          </p>
        </div>
      </div>

      {/* Profile 2 */}
      <div className="flex flex-col gap-4 md:mb-3   border border-[#A275DA] md:w-56 md:h-[302px] h-[386px] w-full rounded-lg">
        <div className="text-left p-3">
          <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
            {profile.name}
          </h4>
          <p className="text-sm font-albert font-normal">{profile.role}</p>
        </div>
        <div className="flex items-center justify-center">
          <img
            src={profile.profileImage.asset.url}
            alt={profile.name}
            className="rounded-full w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileTwo;
