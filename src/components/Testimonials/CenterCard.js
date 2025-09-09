import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const CenterCard = () => {
  const [c, setC] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "centerCard"][0]{
        name, title, description, buttonText,
        profileImage{asset->{url}},
        companyImage{asset->{url}}
      }`)
      .then(setC)
      .catch(console.error);
  }, []);

  const handleScheduleClick = () => fbqTrackEvent("Schedule");

  if (!c) return <div className="h-24" />;

  return (
    <div className="flex flex-col h-full">
      {/* Header row */}
      <div className="flex md:text-base text-xs font-albert gap-6 mb-2">
        <p className="font-normal text-black/70">Leadership</p>
        <p className="font-bold">{c.name}</p>
      </div>

      {/* Title + company */}
      <div className="flex items-center gap-3 mb-4">
        <p className="font-normal md:text-base text-xs">{c.title}</p>
        {c.companyImage?.asset?.url && (
          <img
            src={c.companyImage.asset.url}
            alt={c.name}
            className="h-5 w-auto ml-2"
            loading="lazy"
          />
        )}
      </div>

      {/* Image (no stretch) */}
      <div className="w-full rounded-xl overflow-hidden mb-4">
        <div className="w-full aspect-[16/10]">
          <img
            src={c.profileImage?.asset?.url}
            alt="Profile"
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {/* Description */}
      <p className="md:text-sm text-xs font-albert font-normal leading-relaxed">
        {c.description}
      </p>

      {/* Desktop button anchored to bottom of card */}
      <div className="mt-auto md:flex justify-center items-start hidden">
        <a
          onClick={handleScheduleClick}
          // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
          href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center bg-gradient-to-r from-blue-500 w-full to-purple-500 text-white text-xs md:text-xl font-albert font-bold py-3 rounded-md mt-4"
        >
          {c.buttonText}
        </a>
      </div>
    </div>
  );
};

export default CenterCard;
