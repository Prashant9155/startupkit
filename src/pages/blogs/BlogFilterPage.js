// src/components/BlogFilterPage.jsx
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import client from "../../sanityClient";
import BlogCard from "./BlogCard";
import FeaturedBlog from "./FeaturedBlog";

const CKEY_CATS = "blogCats:v1";
const CKEY_PAGE = (key) => `blogPage:${key}:v1`;

// Build a cache key from current filter + limit + offset
const pageKey = ({ parentId, subId, limit, offset }) =>
  `p:${parentId || "all"}|s:${subId || "none"}|l:${limit}|o:${offset}`;

const readCache = (k) => {
  try {
    const raw = sessionStorage.getItem(k);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
const writeCache = (k, v) => {
  try {
    sessionStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export default function BlogFilterPage() {
  const [categories, setCategories] = useState(() => readCache(CKEY_CATS) || []);
  const [blogs, setBlogs] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState(null); // { parentId, subId } | null
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(() => (window.matchMedia("(max-width: 767px)").matches ? 3 : 9));
  const [hasMore, setHasMore] = useState(true);

  // --------- Responsive limit via matchMedia (cheaper than resize) ----------
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => {
      setLimit(mq.matches ? 3 : 9);
      setOffset(0);
    };
    mq.addEventListener ? mq.addEventListener("change", apply) : mq.addListener(apply);
    apply();
    return () => (mq.removeEventListener ? mq.removeEventListener("change", apply) : mq.removeListener(apply));
  }, []);

  // --------- Fetch categories (cache-first) ----------
  useEffect(() => {
    if (categories?.length) return; // have cache
    const controller = new AbortController();
    client
      .fetch('*[_type == "blogCategory"]{_id, title, parent}', {}, { signal: controller.signal })
      .then((data) => {
        if (data) {
          writeCache(CKEY_CATS, data);
          setCategories(data);
        }
      })
      .catch(() => {})
      .finally(() => {});
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --------- Build GROQ query from filter ----------
  const buildQuery = useCallback(
    ({ parentId, subId, offset, limit }) => {
      if (!parentId && !subId) {
        return {
          query: `*[_type == "blog"] | order(datePosted desc)[${offset}...${offset + limit}]{
            _id, title, description, slug, category, "image": image.asset->url
          }`,
          params: {},
        };
      }
      if (subId) {
        return {
          query: `*[_type=="blog" && category._ref == $subId] | order(datePosted desc)[${offset}...${offset + limit}]{
            _id, title, description, slug, category, "image": image.asset->url
          }`,
          params: { subId },
        };
      }
      return {
        query: `*[_type=="blog" && (category._ref == $parentId || category->parent._ref == $parentId)]
                | order(datePosted desc)[${offset}...${offset + limit}]{
            _id, title, description, slug, category, "image": image.asset->url
          }`,
        params: { parentId },
      };
    },
    []
  );

  // --------- Fetch blogs with cache per page ----------
  const controllerRef = useRef(null);
  useEffect(() => {
    const key = pageKey({
      parentId: selectedFilter?.parentId || null,
      subId: selectedFilter?.subId || null,
      limit,
      offset,
    });

    // Cache-first
    const cached = readCache(CKEY_PAGE(key));
    if (cached) {
      if (offset === 0) setBlogs(cached);
      else setBlogs((prev) => [...prev, ...cached]);
      setHasMore(cached.length === limit);
      // Still fetch in background to refresh cache (optional)
    }

    // Abort any in-flight
    if (controllerRef.current) controllerRef.current.abort();
    controllerRef.current = new AbortController();

    const { query, params } = buildQuery({
      parentId: selectedFilter?.parentId || null,
      subId: selectedFilter?.subId || null,
      offset,
      limit,
    });

    let mounted = true;
    setLoading(true);
    client
      .fetch(query, params, { signal: controllerRef.current.signal })
      .then((data) => {
        if (!mounted || !data) return;
        writeCache(CKEY_PAGE(key), data);

        if (offset === 0) setBlogs(data);
        else setBlogs((prev) => [...prev, ...data]);

        setHasMore(data.length === limit);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
      controllerRef.current?.abort();
    };
  }, [selectedFilter, offset, limit, buildQuery]);

  // --------- Derived lists ----------
  const parentCategories = useMemo(() => categories.filter((c) => !c.parent), [categories]);
  const subcategories = useMemo(() => {
    const pid = selectedFilter?.parentId;
    return pid ? categories.filter((c) => c.parent && c.parent._ref === pid) : [];
  }, [categories, selectedFilter]);

  // --------- Handlers ----------
  const handleFilterChange = (parentId, subId) => {
    if (selectedFilter && selectedFilter.parentId === parentId && selectedFilter.subId === subId) {
      setSelectedFilter(null);
    } else {
      setSelectedFilter({ parentId, subId });
    }
    setOffset(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loadMore = () => setOffset((p) => p + limit);

  // Optional: auto-load next page when near the bottom (mobile quality-of-life)
  const sentinelRef = useRef(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setOffset((p) => p + limit);
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, limit]);

  return (
    <div className="md:mx-20 mx-4 mt-8">
      {/* Featured Blog */}
      <FeaturedBlog />

      <h1 className="text-2xl md:text-4xl font-bold mb-6">Blog Posts</h1>

      {/* Filters */}
      <div className="mb-8">
        <div className="flex overflow-x-auto items-center justify-between py-2 gap-2">
          {parentCategories.map((parent) => {
            const active = selectedFilter && selectedFilter.parentId === parent._id && !selectedFilter.subId;
            return (
              <button
                key={parent._id}
                onClick={() => handleFilterChange(parent._id, null)}
                className={`px-4 py-2 rounded-full border transition-colors duration-200 whitespace-nowrap ${
                  active
                    ? "bg-gradient-to-r from-purple-500 to-purple-400 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {parent.title}
              </button>
            );
          })}
        </div>

        {selectedFilter?.parentId && subcategories.length > 0 && (
          <div className="flex overflow-x-auto space-x-2 py-2 mt-2">
            {subcategories.map((sub) => {
              const active = selectedFilter?.subId === sub._id;
              return (
                <button
                  key={sub._id}
                  onClick={() => handleFilterChange(selectedFilter.parentId, sub._id)}
                  className={`px-4 py-2 rounded-full border transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-r from-purple-500 to-purple-400 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {sub.title}
                </button>
              );
            })}
          </div>
        )}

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

      {/* Grid */}
      {loading && offset === 0 ? (
        <p>Loading blogs...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={loadMore}
                className="px-6 py-3 bg-black text-white rounded transition-colors duration-200 hover:bg-gray-800"
                disabled={loading}
              >
                {loading ? "Loading…" : "Load More"}
              </button>
              {/* Sentinel for optional auto-load (hidden) */}
              <div ref={sentinelRef} className="h-1 w-1 mx-auto opacity-0" />
            </div>
          )}
        </>
      )}
    </div>
  );
}
