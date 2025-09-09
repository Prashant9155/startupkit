import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { urlFor } from "../../sanityClient";
import plus from "../../assets/plus.png"; // one icon; rotate on expand (mobile only)

const CardsSection = () => {
  const [data, setData] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null); // mobile expand target

  useEffect(() => {
    client
      .fetch('*[_type == "processStep"] | order(order asc)')
      .then((cards) => setData(cards || []))
      .catch((err) => console.error("Error fetching data: ", err));
  }, []);

  const toggleDescription = (index) => {
    // Mobile-only expand; desktop has no toggle
    setSelectedCard((cur) => (cur === index ? null : index));
  };

  return (
    <div
      className="relative"
      style={{
        background: "rgba(105, 39, 210, 0.009)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(1.5px)",
      }}
    >
      {/* Purple Background (desktop only) */}
      <div className="absolute md:block inset-0 h-80 mt-40 hidden bg-[#6927D2] rounded-lg -z-10"></div>

      {/* Keep existing layout; exactly 2 per row */}
      <div className="grid grid-cols-2 md:grid-cols-2 md:flex-wrap md:justify-end justify-start gap-8 md:gap-[40px] md:p-6">
        {data.map((item, index) => {
          const expandedMobile = selectedCard === index;

          // Image URL (safe)
          const imgSrc = item?.image ? urlFor(item.image).auto("format").width(500).url() : "";

          return (
            <div
              key={index}
              className={[
                "flex flex-col items-start shadow-md bg-white",
        
                "rounded-3xl py-2 md:py-6 md:px-4 px-2",
              ].join(" ")}
            >
              {/* Step badge */}
              <div className="flex items-center mb-3 md:mb-0 justify-center py-3 w-6 h-5 md:w-8 md:h-8 rounded-full bg-[#6927D2] text-xs md:text-xl font-bold text-white">
                {index + 1}
              </div>

              <div className="text-center w-full">
                {/* Image */}
                {(imgSrc && (window.matchMedia("(min-width: 768px)").matches)) && (
                  <div className="flex justify-center">
                    <img
                      src={imgSrc}
                      alt={item?.title || "Step image"}
                      className="md:w-32 md:h-32 w-16 h-16 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                {/* Title */}
                <p className="md:text-xl text-xs font-bold md:mb-4 mb-2 text-center">
                  {item?.title}
                </p>

                {/* Description: always visible on mobile and desktop */}
                <div className="w-full">
                  <p
                    className={[
                      "text-gray-700",
                      "md:text-sm text-xs",
                      "mx-auto",
                      "leading-relaxed",
                      "block",
                    ].join(" ")}
                    style={{
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      display: window.matchMedia("(min-width: 768px)").matches ? "-webkit-box" : "block",
                    }}
                  >
                    {item?.description}
                  </p>
                </div>

                {/* Remove toggler button on mobile */}
                {/* ...no button rendered... */}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardsSection;
                 