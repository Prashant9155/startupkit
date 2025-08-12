import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Sanity client import
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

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

    const handleScheduleClick = () => {
      fbqTrackEvent("Schedule");
    };

  if (!content) return <p></p>;

  return (
    <div>
      {/* Profile Section */}
      <div className="flex md:text-base text-xs font-albert gap-9 mb-2">
        <p className="font-normal">Leadership</p>
        <p className="font-bold">{content.name}</p>
      </div>

      {/* Profile Image */}
      <div className="flex gap-1 items-center">
        <p className="font-normal md:text-base text-xs">{content.title}</p>
        <img
          src={content.companyImage?.asset.url}
          alt={content.name}
          className="ml-4"
        />
        {/* <p className="text-xs font-extrabold font-montserrat mr-3">
          {content.name}
        </p> */}
      </div>

      {/* Company Image */}
      <div className="">
        <img
          src={content.profileImage?.asset.url}
          alt="Company"
          className="md:w-[380px] flex  w-full md:mb-7 my-4 md:h-[241px] rounded-xl"
        />
      </div>

      {/* Description */}
      <p className="md:text-sm text-xs font-albert font-normal   md:mt-0">
        {content.description}
      </p>

      {/* Button */}
      <div className="md:flex justify-center items-start hidden">
        <a
        onClick={handleScheduleClick}
          href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0W7ZA0PVXZ-ro5OBAdjNWx3V6Ym5kXIToIg7mg-i77-ZTHuox1JKshJ1jyc4RzKdJGX7tSuAqy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center bg-gradient-to-r from-blue-500 md:w-80 w-32 to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4"
        >
          {content.buttonText}
        </a>
      </div>
    </div>
  );
};

export default CenterCard;
