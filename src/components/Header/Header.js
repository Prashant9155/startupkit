import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../sanityClient";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";

const Header = () => {
  const [headerContent, setHeaderContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "headerContent"][0]{
          title,
          subtitle
        }`
      )
      .then((data) => setHeaderContent(data))
      .catch(console.error);
  }, []);

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  if (!headerContent) {
    return <p></p>;
  }

  return (
    <div
      style={{
        background:
          "linear-gradient(270deg, rgba(105, 39, 210, 0.61) 0.04%, #6927D2 103.61%)",
      }}
      className="py-3 px-8 flex items-center justify-center space-x-2"
    >
      <h1 className="text-white font-albert text-xs md:text-lg font-medium flex">
        {headerContent.title}
      </h1>
      <Link
        to="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0W7ZA0PVXZ-ro5OBAdjNWx3V6Ym5kXIToIg7mg-i77-ZTHuox1JKshJ1jyc4RzKdJGX7tSuAqy"
        onClick={handleScheduleClick}
        className="text-white text-sm md:text-lg font-bold underline"
      >
        {headerContent.subtitle}
      </Link>
    </div>
  );
};

export default Header;
