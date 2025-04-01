import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import reviewStar from "../../assets/reviewStar.png";
import imageUrlBuilder from "@sanity/image-url";

// Initialize the image URL builder with your Sanity client
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}

const RatingSection = () => {
  const [ratingData, setRatingData] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "ratingSection"][0]') // Fetch the first document
      .then((data) => setRatingData(data))
      .catch(console.error);
  }, []);

  if (!ratingData) return <div></div>;

  const handleButtonClick = () => {
    if (ratingData.buttonLink) {
      window.open(ratingData.buttonLink, "_blank"); // Open in new tab
    }
  };

  console.log("rating data", ratingData);

  return (
    <div className="md:mt-2 mt-1 text-center">
      <div className="flex md:items-center md:justify-normal items-center justify-center md:mb-4 mb-5 md:space-x-8 space-x-4">
        {/* Rating Section */}
        <div>
          <p className="text-2xl font-bold text-black flex items-center space-x-2">
            <span className="font-bold font-albert md:text-2xl text-lg">
              {ratingData.rating}
            </span>
            <span>
              <img
                src={reviewStar}
                className="w-4 h-4 md:w-5 md:h-5"
                alt="star"
              />
            </span>
          </p>
          <p className="font-albert font-normal text-left mt-2 md:text-sm text-[10px]">
            Rating
          </p>
        </div>

        {/* Reviewers Section */}
        <div className="flex flex-col items-start space-y-2">
          <div className="flex items-center md:space-x-1 space-x-4">
            <p className="md:text-2xl text-lg font-bold text-black font-albert">
              {ratingData.numReviews}+
            </p>
            {/* Display all reviewer images correctly */}
            <div className="flex -space-x-2">
              {ratingData.reviewers &&
                ratingData.reviewers.map((reviewer, index) => (
                  <img
                    key={index}
                    src={urlFor(reviewer.avatar.asset).url()}
                    alt="Reviewer"
                    className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-white"
                  />
                ))}
            </div>
          </div>
          <p className="md:text-sm text-[10px] font-normal font-albert">
            Satisfied Start-Ups
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        className="bg-black rounded-lg text-white px-[1.25rem] md:w-full w-full md:px-6 md:py-3 py-2 md:text-base text-xs font-albert font-semibold"
        style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
        onClick={handleButtonClick}
      >
        <a
          href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0W7ZA0PVXZ-ro5OBAdjNWx3V6Ym5kXIToIg7mg-i77-ZTHuox1JKshJ1jyc4RzKdJGX7tSuAqy"
          target="_blank"
          rel="noopener noreferrer"
        >
          {ratingData.buttonText}
        </a>
      </button>
    </div>
  );
};

export default RatingSection;
