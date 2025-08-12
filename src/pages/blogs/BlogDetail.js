// src/components/BlogDetail.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../../sanityClient";
import { PortableText } from "@portabletext/react";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

const cacheKey = (slug) => `blog:${slug}:v1`;
const readCache = (k) => {
  try { const raw = sessionStorage.getItem(k); return raw ? JSON.parse(raw) : null; } catch { return null; }
};
const writeCache = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} };

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(() => (slug ? readCache(cacheKey(slug)) : null));
  const [prevBlog, setPrevBlog] = useState(null);
  const [nextBlog, setNextBlog] = useState(null);
  const [loading, setLoading] = useState(!blog);
  const controllerRef = useRef(null);

  // GROQ for a single post (fetch asset, not just URL, so we can size it)
  const BLOG_QUERY = `
    *[_type == "blog" && slug.current == $slug][0]{
      _id,
      title,
      description,
      content,
      additionalContent,
      author,
      datePosted,
      image,
      imageTwo,
      slug,
      category->{title, slug}
    }
  `;

  useEffect(() => {
    let mounted = true;
    setPrevBlog(null);
    setNextBlog(null);

    // Abort any in-flight
    if (controllerRef.current) controllerRef.current.abort();
    controllerRef.current = new AbortController();

    // If no cache for this slug, show loader
    if (!readCache(cacheKey(slug))) setLoading(true);

    client
      .fetch(BLOG_QUERY, { slug }, { signal: controllerRef.current.signal })
      .then((data) => {
        if (!mounted) return;
        if (data) {
          setBlog(data);
          writeCache(cacheKey(slug), data);
          // fetch prev/next in parallel
          const params = { date: data.datePosted };
          const prevQ = `*[_type == "blog" && datePosted < $date] | order(datePosted desc)[0]{ slug }`;
          const nextQ = `*[_type == "blog" && datePosted > $date] | order(datePosted asc)[0]{ slug }`;
          return Promise.all([
            client.fetch(prevQ, params, { signal: controllerRef.current.signal }),
            client.fetch(nextQ, params, { signal: controllerRef.current.signal }),
          ]).then(([prev, next]) => {
            if (!mounted) return;
            setPrevBlog(prev || null);
            setNextBlog(next || null);
          });
        } else {
          setBlog(null);
        }
      })
      .catch(() => {
        /* swallow; we render cache/fallback if present */
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
      controllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // PortableText components (customize if you like)
  const ptComponents = useMemo(
    () => ({
      // example customization:
      // block: { h2: ({ children }) => <h2 className="text-2xl font-bold mt-8">{children}</h2> },
      // marks: { link: ({ value, children }) => <a href={value?.href} className="underline">{children}</a> }
    }),
    []
  );

  if (!blog && !loading) {
    return <p className="text-center text-gray-500">Blog not found</p>;
  }

  // Skeleton on first load (simple, no CLS)
  if (loading && !blog) {
    return (
      <div className="mx-4 md:mx-20 mt-8 animate-pulse">
        <div className="h-8 w-1/2 bg-gray-200 rounded mb-4" />
        <div className="h-4 w-1/3 bg-gray-200 rounded mb-6" />
        <div className="w-full h-64 md:h-[35vw] bg-gray-200 rounded-lg mb-6" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 rounded" />
          <div className="h-4 w-2/3 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  // Image helpers
  const heroSrc = blog?.image ? urlFor(blog.image).width(1600).auto("format").url() : null;
  const heroSrcSet = blog?.image
    ? [
        urlFor(blog.image).width(800).auto("format").url() + " 800w",
        urlFor(blog.image).width(1200).auto("format").url() + " 1200w",
        urlFor(blog.image).width(1600).auto("format").url() + " 1600w",
      ].join(", ")
    : undefined;

  const secondSrc = blog?.imageTwo ? urlFor(blog.imageTwo).width(1600).auto("format").url() : null;
  const secondSrcSet = blog?.imageTwo
    ? [
        urlFor(blog.imageTwo).width(800).auto("format").url() + " 800w",
        urlFor(blog.imageTwo).width(1200).auto("format").url() + " 1200w",
        urlFor(blog.imageTwo).width(1600).auto("format").url() + " 1600w",
      ].join(", ")
    : undefined;

  return (
    <div className="mx-4 md:mx-20 mt-8">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">{blog?.title}</h1>

      <p className="mb-4 text-sm text-gray-600">
        By {blog?.author || "—"} on {blog?.datePosted ? new Date(blog.datePosted).toLocaleDateString() : "—"}
      </p>

      {/* Hero Image (reserve space; eager helps LCP on detail page) */}
      {heroSrc && (
        <div className="flex justify-center mb-6">
          <img
            src={heroSrc}
            srcSet={heroSrcSet}
            sizes="(max-width: 1024px) 100vw, 1024px"
            alt={blog.title}
            className="w-full h-64 md:h-[35vw] object-cover rounded-lg"
            width={1600}
            height={900}
            loading="eager"
            decoding="async"
            fetchpriority="high"
          />
        </div>
      )}

      {/* Main Content */}
      {blog?.content && (
        <div className="prose max-w-none mb-6">
          <PortableText value={blog.content} components={ptComponents} />
        </div>
      )}

      {/* Secondary Image (lazy) */}
      {secondSrc && (
        <div className="flex justify-center my-4">
          <img
            src={secondSrc}
            srcSet={secondSrcSet}
            sizes="(max-width: 1024px) 100vw, 1024px"
            alt={blog.title}
            className="w-full h-64 md:h-[35vw] object-cover rounded-lg"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            fetchpriority="low"
          />
        </div>
      )}

      {/* Additional Content */}
      {blog?.additionalContent && (
        <div className="prose max-w-none mb-6">
          <PortableText value={blog.additionalContent} components={ptComponents} />
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        {prevBlog?.slug?.current ? (
          <Link
            to={`/blog/${prevBlog.slug.current}`}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
          >
            ← Previous
          </Link>
        ) : (
          <div />
        )}

        {nextBlog?.slug?.current ? (
          <Link
            to={`/blog/${nextBlog.slug.current}`}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
          >
            Next →
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
