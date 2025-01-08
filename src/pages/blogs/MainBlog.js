// MainBlog.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate instead of useHistory
import mainImg from "../../assets/blogImg.png";

const blogData = [
  {
    id: 1,
    title: "How AI will Change the Future",
    description:
      "The future of AI will see home robots having enhanced intelligence, increased capabilities, and becoming more personal and possibly cute. For example, home robots will overcome navigation, direction",
    category: "Featured Post",
    image: mainImg,
    buttonLabel: "Read more",
  },
];

const MainBlog = () => {
  const navigate = useNavigate(); // Use useNavigate for navigation

  const handleCategoryChange = (event) => {
    const selectedCategory = event.target.value;

    if (selectedCategory === "Elympiad") {
      // Redirect to Elympiad page when selected
      navigate("/elempyad");
    }
    // You can add more conditions for other categories here if needed
  };

  return (
    <div className="bg-white mb-24 ">
      {blogData.map((blog) => (
        <div
          key={blog.id}
          className="flex flex-col md:flex-row items-center justify-between md:items-start gap-8"
        >
          {/* Text Section */}
          <div className="max-w-md text-center md:text-left">
            <p className="font-raleway text-sm font-bold mb-7">
              {blog.category}
            </p>
            <h1 className="text-5xl font-bold mb-5 font-raleway">
              {blog.title}
            </h1>
            <p className="font-raleway font-normal text-sm leading-7 mb-10">
              {blog.description}
            </p>
            <button className="bg-black text-white px-9 py-3 rounded-md text-xs font-raleway font-bold">
              {blog.buttonLabel}
            </button>
          </div>

          <div className="w-full max-w-sm">
            <img src={blog.image} alt={blog.title} className="" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MainBlog;
