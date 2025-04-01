// src/components/BlogDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../../sanityClient";
import BlockContent from "@sanity/block-content-to-react";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [prevBlog, setPrevBlog] = useState(null);
  const [nextBlog, setNextBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "blog" && slug.current == $slug][0]{
            _id,
            title,
            description,
            content,
            additionalContent,
            author,
            datePosted,
            "image": image.asset->url,
            "imageTwo": imageTwo.asset->url,
            slug,
            category->{title, slug}
          }`,
          { slug }
        );
        setBlog(data);
        if(data) {
          // Fetch previous blog (older) and next blog (newer) based on datePosted
          const prev = await client.fetch(
            `*[_type == "blog" && datePosted < $date] | order(datePosted desc)[0]{ slug }`,
            { date: data.datePosted }
          );
          const next = await client.fetch(
            `*[_type == "blog" && datePosted > $date] | order(datePosted asc)[0]{ slug }`,
            { date: data.datePosted }
          );
          setPrevBlog(prev);
          setNextBlog(next);
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
      }
    };

    fetchBlog();
  }, [slug]);

  if (!blog) {
    return <p className="text-center text-gray-500">Blog not found</p>;
  }

  const serializers = {
    types: {},
  };

  return (
    <div className="mx-4 md:mx-20 mt-8">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">{blog.title}</h1>
      <p className="mb-4 text-sm text-gray-600">
        By {blog.author} on {new Date(blog.datePosted).toLocaleDateString()}
      </p>
      <div className="flex justify-center mb-6">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-64 md:h-[35vw] object-cover rounded-lg"
        />
      </div>
      <div className="prose max-w-none mb-6">
        <BlockContent blocks={blog.content} serializers={serializers} />
      </div>
      <div className="flex justify-center my-4">
        {blog.imageTwo && (
          <img
            src={blog.imageTwo}
            alt={blog.title}
            className="w-full h-64 md:h-[35vw] object-cover rounded-lg"
          />
        )}
      </div>
      {blog.additionalContent && (
        <div className="prose max-w-none mb-6">
          <BlockContent blocks={blog.additionalContent} serializers={serializers} />
        </div>
      )}
      {/* Navigation: Previous and Next */}
      <div className="flex justify-between mt-8">
        {prevBlog ? (
          <Link to={`/blog/${prevBlog.slug.current}`} className="px-4 py-2 bg-gray-300 rounded">
            Previous
          </Link>
        ) : <div />}
        {nextBlog ? (
          <Link to={`/blog/${nextBlog.slug.current}`} className="px-4 py-2 bg-gray-300 rounded">
            Next
          </Link>
        ) : <div />}
      </div>
    </div>
  );
};

export default BlogDetail;
