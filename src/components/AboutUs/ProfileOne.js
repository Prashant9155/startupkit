// import React from "react";
// import profileOne from "../../assets/profile1.png";
// import star from "../../assets/star.png";

// const ProfileOne = () => {
//   return (
//     <div>
//       {/* Profile 1 */}
//       <div className="flex flex-col  gap-4 border border-[#A275DA] md:w-56 md:h-[290px] h-[434px] w-full rounded-lg">
//         <div className="text-left p-3">
//           <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
//             Saurabh Siddhartha
//           </h4>
//           <p className="text-sm font-albert font-normal">Founder & CTO</p>
//         </div>
//         <div className="flex items-center justify-center">
//           <img src={profileOne} alt="Saurabh Siddhartha" className="" />
//         </div>
//       </div>
//       {/* Experience Badge */}
//       <div
//         style={{
//           background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
//         }}
//         className="flex flex-col  gap-3 bg-blue-100 text-white p-3 rounded-lg mt-4"
//       >
//         <span className="text-xl">
//           <img src={star} className="h-6 w-6" />
//         </span>
//         <div className="">
//           <p className="font-bold text-base font-albert ">
//             8+ year in Industry
//           </p>
//           <p className="text-sm font-normal font-albert">
//             You're in experienced hands
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileOne;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import star from "../../assets/star.png";

const ProfileOne = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "profileOne" && name == "Saurabh Siddhartha"][0]{
          name,
          role,
          experience,
          profileImage {
            asset -> {url}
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
    <div>
      {/* Profile 1 */}
      <div className="flex flex-col gap-4 border border-[#A275DA] md:w-56 md:h-[290px] h-[371px] w-full rounded-lg">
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

      {/* Experience Badge */}
      <div
        style={{
          background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
        }}
        className="flex flex-col gap-3 bg-blue-100 text-white p-3 rounded-lg mt-4"
      >
        <span className="text-xl">
          <img src={star} className="h-6 w-6" alt="Experience Icon" />
        </span>
        <div>
          <p className="font-bold text-base font-albert">
            {profile.experience}
          </p>
          <p className="text-sm font-normal font-albert">
            You're in experienced hands
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileOne;
