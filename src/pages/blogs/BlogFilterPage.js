// src/components/BlogFilterPage.jsx
import React, { useState, useEffect } from 'react';
import client from '../../sanityClient';
import BlogCard from './BlogCard';
import FeaturedBlog from './FeaturedBlog';
// Optionally, if you want to reuse the subcategory row component:
// import CategoryFilterRow from './CategoryFilterRow';

const BlogFilterPage = () => {
  const [categories, setCategories] = useState([]);
  const [blogs, setBlogs] = useState([]);
  // selectedFilter is either null (no filter) or an object { parentId, subId }
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [loading, setLoading] = useState(false);
  // Pagination states
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(9);
  const [hasMore, setHasMore] = useState(true);

  // Set limit based on screen width.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setLimit(3);
      } else {
        setLimit(9);
      }
      setOffset(0);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch all categories.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await client.fetch('*[_type == "blogCategory"]');
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch blogs based on filter and pagination.
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      let query = '';
      let params = { offset, limit };

      if (!selectedFilter) {
        query = `*[_type == "blog"] | order(datePosted desc)[${offset}...${offset + limit}]{ 
          _id, title, description, slug, category, "image": image.asset->url 
        }`;
      } else {
        const { parentId, subId } = selectedFilter;
        if (subId) {
          query = `*[_type=="blog" && category._ref == $subId] | order(datePosted desc)[${offset}...${offset + limit}]{ 
            _id, title, description, slug, category, "image": image.asset->url 
          }`;
          params.subId = subId;
        } else {
          query = `*[_type=="blog" && (category._ref == $parentId || category->parent._ref == $parentId)] | order(datePosted desc)[${offset}...${offset + limit}]{ 
            _id, title, description, slug, category, "image": image.asset->url 
          }`;
          params.parentId = parentId;
        }
      }

      try {
        const data = await client.fetch(query, params);
        // If first page, replace; otherwise append.
        if (offset === 0) {
          setBlogs(data);
        } else {
          setBlogs(prev => [...prev, ...data]);
        }
        // If we got fewer than limit blogs, there are no more.
        setHasMore(data.length === limit);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
      setLoading(false);
    };

    fetchBlogs();
  }, [selectedFilter, offset, limit]);

  // When a filter option is selected or toggled.
  const handleFilterChange = (parentId, subId) => {
    // Toggle off if the same option is clicked.
    if (selectedFilter && selectedFilter.parentId === parentId && selectedFilter.subId === subId) {
      setSelectedFilter(null);
    } else {
      setSelectedFilter({ parentId, subId });
    }
    setOffset(0);
  };

  // Get only parent categories (those without a parent reference).
  const parentCategories = categories.filter(cat => !cat.parent);

  // Get subcategories for the selected parent.
  const subcategories =
    selectedFilter && selectedFilter.parentId
      ? categories.filter(cat => cat.parent && cat.parent._ref === selectedFilter.parentId)
      : [];

  const loadMore = () => {
    setOffset(prev => prev + limit);
  };

  return (
    <div className="md:mx-20 mx-4 mt-8">
      {/* Featured Blog Section */}
      <FeaturedBlog />

      <h1 className="text-2xl md:text-4xl font-bold mb-6">Blog Posts</h1>
      
      {/* Filter Section */}
      <div className="mb-8">
        {/* Parent Categories Horizontal Row */}
        <div className="flex overflow-x-auto items-center justify-between py-2">
          {parentCategories.map(parent => (
            <button
              key={parent._id}
              onClick={() => handleFilterChange(parent._id, null)}
              className={`px-4 py-2 rounded-full border transition-colors duration-200 whitespace-nowrap ${
                selectedFilter && selectedFilter.parentId === parent._id && !selectedFilter.subId
                  ? 'bg-gradient-to-r from-purple-500 to-purple-400 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {parent.title}
            </button>
          ))}
        </div>
        {/* Subcategories Horizontal Row */}
        {selectedFilter && selectedFilter.parentId && subcategories.length > 0 && (
          <div className="flex overflow-x-auto space-x-2 py-2 mt-2">
            {subcategories.map(sub => (
              <button
                key={sub._id}
                onClick={() => handleFilterChange(selectedFilter.parentId, sub._id)}
                className={`px-4 py-2 rounded-full border transition-colors duration-200 whitespace-nowrap ${
                  selectedFilter.subId === sub._id
                    ? 'bg-gradient-to-r from-purple-500 to-purple-400 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                }`}
              >
                {sub.title}
              </button>
            ))}
          </div>
        )}
        {/* Reset Filters Button */}
        <div className="mt-4">
          <button
            className="px-4 py-2 rounded-md border bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors duration-200"
            onClick={() => {
              setSelectedFilter(null);
              setOffset(0);
            }}
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Blogs Grid */}
      {loading && offset === 0 ? (
        <p>Loading blogs...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map(blog => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
      
      {/* Pagination: Load More Button */}
      {hasMore && !loading && (
        <div className="mt-8 text-center">
          <button 
            onClick={loadMore}
            className="px-6 py-3 bg-black text-white rounded transition-colors duration-200 hover:bg-gray-800"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogFilterPage;
