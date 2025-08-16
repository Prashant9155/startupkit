// src/components/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blogs/${blog.slug.current}`} className="block border rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-xl mb-2">{blog.title}</h2>
        <p className="text-sm text-gray-600">{blog.description.slice(0,100)}...</p>
      </div>
    </Link>
  );
};

export default BlogCard;
