// import React from "react";
// import Marquee from "react-fast-marquee";
// import feature1 from "../../assets/feature1.png";
// import feature2 from "../../assets/feature2.png";
// import feature3 from "../../assets/feature3.png";
// import feature4 from "../../assets/feature1.png";

// const logos = [feature1, feature2, feature3, feature4, feature2];

// const Featured = () => {
//   return (
//     <div className="relative">
//       <div>
//         <p
//           className="font-bold font-albert md:text-base text-xs text-center"
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           FEATURED IN
//         </p>
//       </div>

//       <div className="md:mt-20 mt-5 overflow-hidden relative">
//         <div className="absolute top-0 left-0 h-full md:w-40 w-5 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//         <div className="absolute top-0 right-0 h-full md:w-40 w-5 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//         <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
//           {logos.map((logo, index) => (
//             <img
//               key={index}
//               src={logo}
//               alt={`Logo ${index + 1}`}
//               className="md:h-8 md:w-32 h-6 w-14  md:mx-20 mx-12  object-contain"
//             />
//           ))}
//         </Marquee>
//       </div>
//     </div>
//   );
// };

// export default Featured;

import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import client from "../../sanityClient";

const Featured = () => {
  const [featuredContent, setFeaturedContent] = useState(null);

  useEffect(() => {
    const fetchFeaturedContent = async () => {
      const query = `*[_type == "featuredContent"]{title, logos[]{asset->{url}}}[0]`; // Fetching the first featuredContent document
      const data = await client.fetch(query);
      setFeaturedContent(data);
    };

    fetchFeaturedContent();
  }, []);

  if (!featuredContent) return <div></div>;

  return (
    <div className="relative">
      <div>
        <p
          className="font-bold font-albert md:text-base text-xs text-center"
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {featuredContent.title} {/* Display the title from Sanity */}
        </p>
      </div>

      <div className="md:mt-20   mt-5 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full md:w-40 w-5 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full md:w-40 w-5 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={40} loop={0} pauseOnHover={true}>
          {featuredContent.logos.map((logo, index) => (
            <img
              key={index}
              src={logo.asset.url} // Accessing the image URL from the Sanity asset
              alt={`Logo ${index + 1}`}
              className="md:h-8 md:w-32 h-6 w-14 md:mx-20 mx-12 object-contain"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Featured;
