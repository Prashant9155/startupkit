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
        className="w-full h-[250px] object-cover md:rounded-t-lg rounded-lg"
      />
      <div className="md:p-4 mt-5 md:mt-0">
        <h2 className="md:text-lg text-sm font-bold mb-3 font-albert">
          {title}
        </h2>
        <p className="md:text-sm text-[10px] text-[#666] font-normal mb-2">
          {description}
        </p>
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
  const [blogsPerPage, setBlogsPerPage] = useState(4);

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
        console.log("Fetched blogs:", data); // Log the fetched data
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    // Adjust number of blogs per page based on window width
    const updateBlogsPerPage = () => {
      if (window.innerWidth < 768) {
        setBlogsPerPage(2); // 2 blogs per page on mobile/tablet
      } else {
        setBlogsPerPage(4); // 4 blogs per page on desktop
      }
    };

    updateBlogsPerPage(); // Set initial value based on current window size

    // Add event listener to update blogsPerPage on window resize
    window.addEventListener("resize", updateBlogsPerPage);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", updateBlogsPerPage);
    };
  }, []);

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  console.log("Total pages:", totalPages); // Log total pages to debug

  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = blogs.slice(startIndex, startIndex + blogsPerPage);
  console.log("Current blogs:", currentBlogs); // Log current blogs to debug

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleCaseStudyClick = () => {
    setShowCaseStudy(true);
  };

  return (
    <div className="min-h-screen">
      <div className="mt-16 mb-24 flex md:flex-row md:flex-wrap flex-col md:justify-between gap-4">
        <select className="md:border-b p-2 text-[#787979] border-[#6927D2] rounded-md md:rounded-[0px] shadow-lg md:shadow-none">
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
        <div className="mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 md:gap-20 gap-5">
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
