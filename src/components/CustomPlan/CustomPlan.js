import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../sanityClient"; // Sanity client
import imageUrlBuilder from "@sanity/image-url"; // Image URL builder

const builder = imageUrlBuilder(client);

const CustomPlanCard = () => {
  const [customPlanData, setCustomPlanData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch custom plan data from Sanity
    const query = '*[_type == "customPlanCard"][0]';
    client.fetch(query).then((data) => {
      setCustomPlanData(data);
    });
  }, []);


  if (!customPlanData) {
    return <div></div>;
  }

  // Generate the image URL using imageUrlBuilder
  const imageUrl = customPlanData.image
    ? builder.image(customPlanData.image).url()
    : "";

  if (!imageUrl) {
    console.error("Image URL is missing");
    return <div>Error: Image not available</div>;
  }

  return (
    <div
      style={{
        background:
          "var(--5, linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%))",
      }}
      className="lg:max-w-screen-xl mx-8 md:mx-44 flex flex-col lg:flex-row items-center mt-8 md:mt-24 gap-10 lg:gap-20 md:mb-36 mb-8 px-6 md:px-16 rounded-lg  py-6 lg:py-9"
    >
      {/* Left Section: Image */}
      <div className="flex-shrink-0  max-w-xs lg:max-w-md">
        <img
          src={imageUrl}
          alt="Custom Plan"
          className="md:w-72 w-52 h-52 md:h-72 object-contain rounded-lg"
        />
      </div>

      {/* Right Section: Text Content */}
      <div className="flex-grow text-center lg:text-left">
        <h2 className="text-2xl lg:text-3xl font-bold font-albert">
          {customPlanData.title}
        </h2>
        <p className="text-base lg:text-xl font-medium font-albert mt-4 lg:mt-6">
          {customPlanData.description}
        </p>
        <div className="flex justify-center lg:justify-start">
          <a
            // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
            href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
            style={{
              background:
                "linear-gradient(273deg, #A275DA 4.61%, #4141FA 96.42%)",
              boxShadow: "0px 6px 8px 0px rgba(0, 0, 0, 0.25)",
            }}
            className="mt-5 lg:mt-6 w-60 px-4 py-2 font-bold text-white rounded-lg shadow text-sm lg:text-base text-center"
          >
            {customPlanData.buttonText}
          </a>
        </div>
      </div>
    </div>
  );
};

export default CustomPlanCard;
