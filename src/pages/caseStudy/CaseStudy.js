// src/pages/caseStudy/CaseStudy.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

const LIST_QUERY = `
*[_type=="caseStudy"]|order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  industry,
  scopeOfWork,
  techStack[]{name},
  logo,
  cardImage
}
`;

const CACHE_KEY = "caseStudies:list:v1";
const readCache = () => {
  try { const raw = sessionStorage.getItem(CACHE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
};
const writeCache = (v) => { try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(v)); } catch {} };

export default function CaseStudy() {
  const navigate = useNavigate();
  const [items, setItems] = useState(() => readCache() || []);
  const [loading, setLoading] = useState(items.length === 0);
  const abortRef = useRef(null);

  const handleCardClick = (slug) => navigate(`/case-study/${slug}`);

  useEffect(() => {
    // abort any in-flight
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    // show spinner only if no cache
    if (items.length === 0) setLoading(true);

    client
      .fetch(LIST_QUERY, {}, { signal: controller.signal })
      .then((res) => {
        if (!res) return;
        writeCache(res);
        setItems(res);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fetch once

  return (
    <div className="w-full px-4 py-8">
      <div className="text-center mb-8">
        <p className="text-indigo-500 font-medium">Case Studies</p>
        <h1 className="text-3xl font-bold">Our Success Stories</h1>
        <p className="text-gray-600 max-w-2xl mx-auto mt-2">
          Explore how we've transformed digital experiences across diverse
          industries, delivering impactful results for our clients.
        </p>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading…</div>
      ) : (
        <div className="flex flex-col max-w-3xl mx-auto gap-20">
          {items.map((item) => {
            // Prefer cardImage; fallback to logo
            const card = urlFor(item.cardImage);
            const logo = urlFor(item.logo);
            const imgFor = card || logo;

            // Build responsive URLs only if we have an image
            const src = imgFor?.width(1200).auto("format").url();
            const srcSet = imgFor
              ? [
                  imgFor.width(600).auto("format").url() + " 600w",
                  imgFor.width(900).auto("format").url() + " 900w",
                  imgFor.width(1200).auto("format").url() + " 1200w",
                ].join(", ")
              : undefined;

            return (
              <div
                key={item._id}
                onClick={() => handleCardClick(item.slug)}
                className="flex flex-col lg:flex-row shadow-md rounded-xl overflow-hidden w-full border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
              >
                {/* Logo / Image */}
                <div className="w-1/2 flex items-center justify-center">
                  {src ? (
                    <img
                      src={src}
                      srcSet={srcSet}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt={item.title}
                      className="w-full"
                      // reserve space to avoid CLS; rough 3:2 default
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="p-8 text-gray-400">{item.title}</div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-6 lg:w-2/3">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>

                  {/* Tech Stack */}
                  <div className="mb-2">
                    <div className="flex flex-wrap gap-2">
                      {(item.techStack || []).map((t, idx) => (
                        <span
                          key={idx}
                          className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full"
                        >
                          {t?.name || t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Industry */}
                  <div className="my-2">
                    <p className="text-sm font-semibold mb-1">Industry</p>
                    <div className="flex flex-wrap gap-2">
                      {(item.industry || []).map((ind, idx) => (
                        <span
                          key={idx}
                          className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
