import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";
import SectionHeader from "../../utils/SectionHeader";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

const LIST_QUERY = `
*[_type=="caseStudy"] | order(_createdAt desc) {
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

export default function CaseStudy() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef(null);

  const handleCardClick = (slug) => navigate(`/case-study/${slug}`);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    client
      .fetch(LIST_QUERY, {}, { signal: controller.signal })
      .then((res) => setItems(res || []))
      .catch((err) => {
        if (err.name !== "AbortError")
          console.error("CaseStudy list error:", err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="w-full px-4">
      <SectionHeader
        badgeText="Case Studies"
        title={
          <>
            <span>
              Our Success <span className="gr-text">Stories</span>
            </span>
          </>
        }
        subtitle={
          <>
            <span className="text-xs md:text-base font-light text-gray-300">
              Explore how we've transformed digital experiences<br /> across diverse
              industries, delivering<br/> impactful results for our clients.
            </span>
          </>
        }
      />

      {loading ? (
        <div className="text-center text-gray-50">Loading…</div>
      ) : (
        <div className="flex flex-col max-w-3xl mx-auto gap-20">
          {items.map((item) => {
            const card = urlFor(item.cardImage);
            const logo = urlFor(item.logo);
            const imgFor = card || logo;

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
                {/* Image / Logo */}
                <div className="w-full lg:w-1/2 flex items-center justify-center">
                  {src ? (
                    <img
                      src={src}
                      srcSet={srcSet}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt={item.title}
                      className="w-full h-auto"
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="p-8 text-gray-50">{item.title}</div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-6 lg:w-1/2 text-gray-50">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>

                  {/* Tech Stack */}
                  {!!(item.techStack || []).length && (
                    <div className="mb-2">
                      <div className="flex flex-wrap gap-2">
                        {item.techStack.map((t, idx) => (
                          <span
                            key={idx}
                            className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full"
                          >
                            {t?.name || t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Industry */}
                  {!!(item.industry || []).length && (
                    <div className="my-2">
                      <p className="text-sm font-semibold mb-1">Industry</p>
                      <div className="flex flex-wrap gap-2">
                        {item.industry.map((ind, idx) => (
                          <span
                            key={idx}
                            className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full"
                          >
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
