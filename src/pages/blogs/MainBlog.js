// import React from "react";
// import { useNavigate } from "react-router-dom";
// import blogData from "./blogData";

// const MainBlog = () => {
//   const navigate = useNavigate();

//   const firstBlog = blogData[0];

//   const handleReadMore = (id) => {
//     navigate(`/blog/${id}`);
//   };

//   return (
//     <div className="bg-white mb-24">
//       {firstBlog && (
//         <div
//           key={firstBlog.id}
//           className="flex flex-col md:flex-row items-center justify-between md:items-start gap-8"
//         >
//           <div className="max-w-md text-center md:text-left">
//             <p className="font-raleway text-sm font-bold mb-7">
//               {firstBlog.category}
//             </p>
//             <h1 className="text-5xl font-bold mb-5 font-raleway">
//               {firstBlog.title}
//             </h1>
//             <p className="font-raleway font-normal text-sm leading-7 mb-10">
//               {firstBlog.description}
//             </p>
//             <button
//               className="bg-black text-white px-9 py-3 rounded-md text-xs font-raleway font-bold"
//               onClick={() => handleReadMore(firstBlog.id)}
//             >
//               read more
//             </button>
//           </div>

//           {/* Image Section */}
//           <div className="w-full max-w-sm">
//             <img
//               src={firstBlog.image}
//               alt={firstBlog.title}
//               className="w-full h-auto"
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MainBlog;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../sanityClient";

const MainBlog = () => {
  const navigate = useNavigate();
  const [featuredBlog, setFeaturedBlog] = useState(null);

  useEffect(() => {
    const fetchFeaturedBlog = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "blog" && featured == true] | order(_createdAt desc)[0] {
            _id,
            title,
            description,
            content,
            additionalContent,
            category,
            "image": image.asset->url,
            "imageTwo": imageTwo.asset->url,
            author,
            datePosted
          }`
        );
        setFeaturedBlog(data);
      } catch (error) {
        console.error("Error fetching blog data:", error);
      }
    };

    fetchFeaturedBlog();
  }, []);

  const handleReadMore = (_id) => {
    navigate(`/blog/${_id}`);
  };

  return (
    <div className="bg-white mb-24">
      <h2 className="text-[#333] md:mb-7 mb-3 font-raleway md:text-xs text-[10px] font-bold">
        Featured Post
      </h2>
      {featuredBlog && (
        <div
          key={featuredBlog._id}
          className="flex flex-col md:flex-row items-center justify-between md:items-start gap-8"
        >
          {/* Blog Text Section */}
          <div className="max-w-md text-left md:text-left">
            <h1 className="md:text-5xl text-xl font-bold md:mb-5 mb-2 font-raleway">
              {featuredBlog.title}
            </h1>
            <p className="font-raleway text-[#666] font-normal text-sm leading-7 md:mb-10 mb-0">
              {featuredBlog.description}
            </p>
            <button
              className="bg-black hidden md:flex text-white px-9 py-3 rounded-md text-xs font-raleway font-bold"
              onClick={() => handleReadMore(featuredBlog._id)}
            >
              Read More
            </button>
          </div>

          {/* Blog Images Section */}
          <div className="w-full max-w-sm">
            <img
              src={featuredBlog.image}
              alt={featuredBlog.title}
              className="w-full h-auto mb-4"
            />
            <button
              className="bg-black text-white px-9 py-3 block md:hidden rounded-md text-xs font-raleway font-bold"
              onClick={() => handleReadMore(featuredBlog._id)}
            >
              Read More
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainBlog;
