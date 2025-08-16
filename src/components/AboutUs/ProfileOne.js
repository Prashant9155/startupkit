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

      {/* Experience Badge */}
      <div
        style={{
          background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)",
        }}
        className="flex flex-col items-center gap-3 text-white p-4 rounded-lg mt-2 shadow-lg"
      >
        <span className="text-xl">
          <img src={star} className="h-6 w-6" alt="Experience Icon" />
        </span>
        <div className="text-center">
          <p className="font-bold text-base font-albert">{profile.experience}</p>
          <p className="text-sm font-normal font-albert">
            You're in experienced hands
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileOne;
