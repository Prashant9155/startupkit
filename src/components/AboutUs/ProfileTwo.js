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
    <div className="flex flex-col-reverse items-center md:items-start">
      {/* Happy Clients Badge */}
      <div
        style={{
          background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
        }}
        className="w-full flex flex-col items-center gap-3 text-white p-4 rounded-lg shadow-lg mt-2"
      >
        <span className="text-xl">
          <img src={smile} className="w-6 h-6" alt="Happy Clients Icon" />
        </span>
        <div className="text-center">
          <p className="font-bold text-base font-albert">
            {profile.happyClientsBadge.title}
          </p>
          <p className="text-sm font-normal">
            {profile.happyClientsBadge.description}
          </p>
        </div>
      </div>

      {/* Profile 2 */}
      <div className="flex flex-col border border-[#A275DA] md:w-56 w-full rounded-lg overflow-hidden shadow-md">
        <div className="text-left p-2">
          <h4 className="font-bold text-lg font-albert mb-0.5">{profile.name}</h4>
          <p className="text-sm font-albert font-normal">{profile.role}</p>
        </div>
        <div className="flex items-center justify-center">
          <img
            src={profile.profileImage.asset.url}
            alt={profile.name}
            className="w-full h-52 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileTwo;
