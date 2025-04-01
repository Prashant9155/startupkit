import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Your Sanity client

const ThirdTestimonial = () => {
  const [testimonialData, setTestimonialData] = useState(null);

  useEffect(() => {
    // Fetch data from Sanity
    client
      .fetch(
        `*[_type == "thirdTestimonial" && featured == true][0]{
          name,
          position,
          company,
          leadership,
          description,
          "personImage": personImage.asset->url,
          "companyLogo": companyLogo.asset->url
        }`
      )
      .then((data) => setTestimonialData(data))
      .catch(console.error);
  }, []);

  if (!testimonialData) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <img
          src={testimonialData.personImage}
          alt={testimonialData.name}
          className="w-24 h-28"
        />
        <div className="ml-5">
          <p className="text-xs text-black font-normal font-albert mb-1">
            {testimonialData.leadership}
          </p>
          <h2 className="text-sm font-bold font-albert mb-1">
            {testimonialData.name}
          </h2>
          <p className="md:text-sm text-xs font-normal font-albert mb-1">
            {testimonialData.position} at {testimonialData.company}
          </p>

          <div className="flex gap-1 items-center">
            <img src={testimonialData.companyLogo} />
            {/* <p className="text-xs font-extrabold font-montserrat">
              {testimonialData.company}
            </p> */}
          </div>
        </div>
      </div>
      <p className="text-sm font-normal font-albert">
        {testimonialData.description}
      </p>
    </div>
  );
};

export default ThirdTestimonial;
