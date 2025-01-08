import React from "react";
import { useParams } from "react-router-dom";
import blogData from "./blogData";

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogData.find((item) => item.id === parseInt(id));

  if (!blog) {
    return <p className="text-center text-gray-500">Blog not found</p>;
  }

  return (
    <div className="max-w-5xl mx-52 mt-24">
      <p className=" mb-8">
        <span className="text-sm font-albert font-medium">Author - </span>
        <span className="text-[#999] text-xs font-medium">Game Enthusiast</span>
      </p>
      <h1 className="text-4xl font-raleway font-bold mb-10">{blog.title}</h1>
      <img
        src={blog.image}
        alt={blog.title}
        className="w-[850px] h-[380px] rounded-lg mb-6"
      />
      <div className="flex gap-4 items-center mb-16">
        <p className="font-bold text-xs font-roboto">{blog.author}</p>
        <p className="text-[#999] text-xs font-roboto font-medium">
          {blog.datePosted}
        </p>
      </div>
      <p className="text-xs font-normal text-[#666] leading-relaxed mb-6">
        {blog.content}
      </p>
      <img
        src={blog.imageTwo}
        alt={blog.imageTwo}
        className="w-[850px] h-[380px] rounded-lg mb-6"
      />

      <p className="text-xs font-normal text-[#666] leading-relaxed mb-6">
        {blog.additionalContent}
      </p>
    </div>
  );
};

export default BlogDetail;
