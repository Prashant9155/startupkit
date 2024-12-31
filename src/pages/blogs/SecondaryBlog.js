import React, { useState } from "react";
import blogImgOne from "../../assets/blogOne.png";
import blogImgTwo from "../../assets/blogTwo.png";

// Sample data array
const data = [
  {
    id: 1,
    title: "Who is the best singer on charts? Know here!",
    description:
      "Check out the trending singers and their performances that have taken the music charts by storm.",
    image: blogImgOne,
    buttonText: "Read More...",
  },
  {
    id: 2,
    title: "How to start an export-import business from home?",
    description:
      "Explore step-by-step guidance on launching an export-import business with handy tips and resources.",
    image: blogImgTwo,
    buttonText: "Read More...",
  },
  {
    id: 3,
    title: "Who is the best singer on charts? Know here!",
    description:
      "Check out the trending singers and their performances that have taken the music charts by storm.",
    image: blogImgOne,
    buttonText: "Read More...",
  },
  {
    id: 4,
    title: "How to start an export-import business from home?",
    description:
      "Explore step-by-step guidance on launching an export-import business with handy tips and resources.",
    image: blogImgTwo,
    buttonText: "Read More...",
  },
  {
    id: 5,
    title: "Top 10 travel destinations to explore this year!",
    description:
      "Discover the most popular travel spots that you should visit for an unforgettable experience.",
    image: blogImgOne,
    buttonText: "Read More...",
  },
  {
    id: 6,
    title: "Mastering the art of cooking: Tips for beginners",
    description:
      "Learn how to improve your cooking skills with simple techniques and delicious recipes.",
    image: blogImgTwo,
    buttonText: "Read More...",
  },
];

const Card = ({ title, description, image, buttonText }) => (
  <div className="overflow-hidden">
    <img
      src={image}
      alt={title}
      className="w-[522px] object-cover rounded-xl"
    />
    <div className="mt-7">
      <h2 className="text-lg font-bold mb-3 font-albert">{title}</h2>
      <p className="text-sm text-[#666] font-normal mb-2">{description}</p>
      <button className="text-[#7C4EE4] underline text-sm font-bold font-albert">
        {buttonText}
      </button>
    </div>
  </div>
);

const SecondaryBlog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 4;

  // Calculate total pages
  const totalPages = Math.ceil(data.length / blogsPerPage);

  // Get current blogs to display
  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = data.slice(startIndex, startIndex + blogsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="min-h-screen">
      {/* Blogs Grid */}
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20">
        {currentBlogs.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
            buttonText={item.buttonText}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-40 space-x-3">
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
