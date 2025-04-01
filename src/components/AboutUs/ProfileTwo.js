import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Import Sanity client
import smile from "../../assets/smile.png";

const ProfileTwo = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Fetch ProfileTwo data from Sanity
    client
      .fetch(
        `*[_type == "profileTwo"][0]{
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
    <div className="flex flex-col gap-4">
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
      <div className="flex flex-col  border border-[#A275DA] md:w-56 md:max-h-lvh w-full rounded-lg mb-">
        <div className="text-left p-2">
          <h4 className="font-bold text-base font-albert text-left mt-2 md:mt-0 mb-1">
            {profile.name}
          </h4>
          <p className="text-sm font-albert font-normal">{profile.role}</p>
        </div>
        <div className="flex items-center justify-center">
          <img
            src={profile.profileImage.asset.url}
            alt={profile.name}
            className="w-full object-cover h-52 rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileTwo;
