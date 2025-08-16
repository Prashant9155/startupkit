// src/components/FeaturedBlog.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../../sanityClient';

const FeaturedBlog = () => {
  const [featured, setFeatured] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "blog" && featured == true] | order(datePosted desc)[0]{
            _id,
            title,
            description,
            "image": image.asset->url,
            slug
          }`
        );
        setFeatured(data);
      } catch (error) {
        console.error('Error fetching featured blog:', error);
      }
    };
    fetchFeatured();
  }, []);

  if (!featured) return null;

  return (
    <div className="flex flex-col md:flex-row bg-white p-4 mb-8">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold mb-2">{featured.title}</h2>
        <p className="mb-4">{featured.description}</p>
        <button 
          onClick={() => navigate(`/blogs/${featured.slug.current}`)}
          className="bg-gradient-to-r from-purple-500 to-purple-400 text-white px-4 py-2 rounded w-fit">
          Read More
        </button>
      </div>
      <div className="flex-1">
        <img 
          src={featured.image} 
          alt={featured.title} 
          className="w-full h-64 md:h-96 object-cover rounded" />
      </div>
    </div>
  );
};

export default FeaturedBlog;
