// import React from "react";
// import stuffin from "../../assets/stuffin.png";
// import testimonial from "../../assets/testimonial.png";

// const FirstTestimonial = () => {
//   return (
//     <div>
//       {/* First Card */}
//       <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-t-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pr-7 ">
//         <div className="flex items-center mb-4">
//           <img src={testimonial} alt="Person" className="w-24 h-28" />
//           <div className="ml-5">
//             <p className="text-xs text-black font-normal font-albert mb-2">
//               LEADERSHIP
//             </p>
//             <h2 className="text-sm font-bold font-albert mb-2">Name</h2>
//             <p className="text-sm font-normal font-albert mb-2">
//               CEO and Founder Juno
//             </p>

//             <div className="flex gap-1 items-center">
//               <img src={stuffin} className="md:w-5 h-7" />
//               <p className="text-xs font-extrabold font-montserrat">Stuffin</p>
//             </div>
//           </div>
//         </div>
//         <p className="text-sm font-normal font-albert">
//           You can have an AI Writing Assistant, trained to write killer Tweets
//           and replies, in your tone of voice, that also knows what you think
//           about topics discussed. You can have an AI Writing 🤖
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FirstTestimonial;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Import your configured Sanity client

const FirstTestimonial = () => {
  const [testimonialData, setTestimonialData] = useState(null);

  useEffect(() => {
    // Fetch data from Sanity
    client
      .fetch(
        `*[_type == "firsttestimonial" && featured == true][0]{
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
    return <p>load</p>;
  }

  return (
    <div>
      {/* First Card */}
      <div className="flex flex-col mb-10 md:mb-0 items-start md:border md:border-l-0 md:border-t-0 border-r-[#A275DA] border-b-[#A275DA] md:pt-7 md:pb-3 md:pr-7">
        <div className="flex items-center mb-4">
          <img
            src={testimonialData.personImage}
            alt={testimonialData.name}
            className="w-24 h-28"
          />
          <div className="ml-5">
            <p className="text-xs text-black font-normal font-albert mb-2">
              {testimonialData.leadership}
            </p>
            <h2 className="text-sm font-bold font-albert mb-2">
              {testimonialData.name}
            </h2>
            <p className="text-sm font-normal font-albert mb-2">
              {testimonialData.position} at {testimonialData.company}
            </p>

            <div className="flex gap-1 items-center">
              <img src={testimonialData.companyLogo} className="md:w-20 h-7" />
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
    </div>
  );
};

export default FirstTestimonial;
