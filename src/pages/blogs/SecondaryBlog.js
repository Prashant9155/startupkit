// // src/components/SecondaryBlog.js
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import blogData from "./blogData";
// import elem from "../../assets/elem.png";

// const Card = ({ id, title, description, image, buttonText }) => (
//   <Link to={`/blog/${id}`} className="block overflow-hidden">
//     <div className="overflow-hidden cursor-pointer rounded-lg">
//       <img
//         src={image}
//         alt={title}
//         className="w-full h-[250px] object-cover rounded-t-lg"
//       />
//       <div className="p-4">
//         <h2 className="text-lg font-bold mb-3 font-albert">{title}</h2>
//         <p className="text-sm text-[#666] font-normal mb-2">{description}</p>
//         <button className="text-[#7C4EE4] underline text-sm font-bold font-albert">
//           {buttonText}
//         </button>
//       </div>
//     </div>
//   </Link>
// );

// const SecondaryBlog = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [showCaseStudy, setShowCaseStudy] = useState(false);
//   const blogsPerPage = 4;

//   const totalPages = Math.ceil(blogData.length / blogsPerPage);
//   const startIndex = (currentPage - 1) * blogsPerPage;
//   const currentBlogs = blogData.slice(startIndex, startIndex + blogsPerPage);

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handleCaseStudyClick = () => {
//     setShowCaseStudy(true);
//   };

//   return (
//     <div className="min-h-screen">
//       <div className="mt-16 mb-24 flex flex-wrap justify-between gap-4">
//         <select className="border-b p-2 text-[#787979] border-[#6927D2]">
//           <option className="text-[#787979]">Categories</option>
//           <option className="text-[#787979]">Insights</option>
//           <option className="text-[#787979]">R&D</option>
//           <option className="text-[#787979]">Whitepapers</option>
//           <option className="text-[#787979]">News</option>
//         </select>
//         <select className="border-b border-[#6927D2] p-2 text-[#787979]">
//           <option className="">Services</option>
//         </select>
//         <select className="border-b border-[#6927D2] p-2 text-[#787979]">
//           <option className="">Industries</option>
//         </select>

//         <div
//           className="border-b border-[#6927D2] p-2 text-[#787979] cursor-pointer"
//           onClick={handleCaseStudyClick}
//         >
//           Case Study
//         </div>
//       </div>

//       {showCaseStudy ? (
//         <div className="mx-auto grid grid-cols-1 gap-20">
//           <Card
//             key={1}
//             title="ElemPyad Case Study"
//             description="Discover how ElemPyad made an impact in the industry with their innovative solutions."
//             image={elem}
//             buttonText="Read More..."
//           />
//         </div>
//       ) : (
//         <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20">
//           {currentBlogs.map((item) => (
//             <Card
//               key={item.id}
//               id={item.id}
//               title={item.title}
//               description={item.description}
//               image={item.image}
//               buttonText={item.buttonText}
//             />
//           ))}
//         </div>
//       )}

//       {/* Pagination */}
//       <div className="flex justify-center mt-40 space-x-3">
//         {Array.from({ length: totalPages }, (_, index) => (
//           <button
//             key={index + 1}
//             onClick={() => handlePageChange(index + 1)}
//             className={`w-10 h-10 flex items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${
//               currentPage === index + 1
//                 ? "bg-[#7C4EE4] text-white"
//                 : "bg-white text-[#7C4EE4] border-[#7C4EE4]"
//             }`}
//           >
//             {index + 1}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SecondaryBlog;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import client from "../../sanityClient";
import CaseStudy from "./CaseStudy";

const Card = ({ id, title, description, image, buttonText }) => (
  <Link to={`/blog/${id}`} className="block overflow-hidden">
    <div className="overflow-hidden cursor-pointer rounded-lg">
      <img
        src={image}
        alt={title}
        className="w-full h-[250px] object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-3 font-albert">{title}</h2>
        <p className="text-sm text-[#666] font-normal mb-2">{description}</p>
        <button className="text-[#7C4EE4] underline text-sm font-bold font-albert">
          {buttonText}
        </button>
      </div>
    </div>
  </Link>
);

const SecondaryBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  const blogsPerPage = 4;

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "blog" && featured == false] {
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
        console.log(data); // Log the fetched data
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  console.log("Total pages:", totalPages); // Log total pages to debug

  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = blogs.slice(startIndex, startIndex + blogsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleCaseStudyClick = () => {
    setShowCaseStudy(true);
  };

  return (
    <div className="min-h-screen">
      <div className="mt-16 mb-24 flex md:flex-row md:flex-wrap flex-col md:justify-between  gap-4">
        <select
          // style={{ boxShadow: "4px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
          className="md:border-b p-2 text-[#787979] border-[#6927D2] rounded-md md:rounded-[0px] shadow-lg md:shadow-none"
        >
          <option className="text-[#787979]">All</option>
          <option className="text-[#787979]">Insights</option>
          <option className="text-[#787979]">R&D</option>
          <option className="text-[#787979]">Whitepapers</option>
          <option className="text-[#787979]">News</option>
        </select>
        <select className="md:border-b p-2 text-[#787979] border-[#6927D2] rounded-md md:rounded-[0px] shadow-lg md:shadow-none">
          <option className="">Services</option>
        </select>
        <select className="md:border-b p-2 text-[#787979] border-[#6927D2] rounded-md md:rounded-[0px] shadow-lg md:shadow-none">
          <option className="">Industries</option>
        </select>

        <div
          className="md:border-b p-2 text-[#787979] border-[#6927D2] rounded-md md:rounded-[0px] shadow-lg md:shadow-none"
          onClick={handleCaseStudyClick}
        >
          Case Study
        </div>
      </div>

      {showCaseStudy ? (
        <CaseStudy />
      ) : (
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20">
          {currentBlogs.map((item) => (
            <Card
              key={item._id}
              id={item._id}
              title={item.title}
              description={item.description}
              image={item.image}
              buttonText="Read More..."
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center md:mt-40 mt-16 space-x-3">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageChange(index + 1)}
            className={`w-10 h-10 flex items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${
              currentPage === index + 1
                ? "bg-[#7C4EE4] text-white"
                : "bg-white text-[#7C4EE4] border-[#7C4EE4]"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SecondaryBlog;
