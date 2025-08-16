import React, { useState, useEffect } from "react";
import sanityClient from "../../sanityClient";
import tick from "../../assets/tick.png";

const PricingMobile = () => {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    sanityClient
      .fetch(
        `*[_type == "pricingPlan"] | order(coalesce(order, _createdAt) asc){
          _id,
          title,
          priceIndia,
          priceOutsideIndia,
          price, // legacy fallback
          description,
          features,
          buttonText,
          buttonLink,
          highlight
        }`
      )
      .then((data) => setPricingPlans(data || []))
      .catch(console.error);
  }, []);

  const nextCard = () => setCurrentIndex((i) => (i + 1) % pricingPlans.length);
  const prevCard = () => setCurrentIndex((i) => (i - 1 + pricingPlans.length) % pricingPlans.length);

  const current = pricingPlans[currentIndex];
  const displayedPrice = current?.priceOutsideIndia || current?.price || ""; // ✅ India first

  return (
    <div>
      <div className="md:hidden w-full">
        {pricingPlans.length > 0 && current && (
          <div
            key={current._id}
            className={`w-full border border-[#A275DA] rounded-lg p-7 flex flex-col text-center ${
              current.highlight
                ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
                : "bg-white"
            }`}
          >
            <h2 className="text-2xl font-bold font-albert text-left mb-4">
              {current.title}
            </h2>

            <p className="text-xl font-bold font-albert text-left mb-4">
              {displayedPrice}
            </p>

            <p className="font-albert font-light text-sm mb-7 text-left">
              {current.description}
            </p>

            {Array.isArray(current.features) && (
              <ul className="mb-6 space-y-2">
                {current.features.map((feature, i) => (
                  <li
                    key={`${current._id}-feat-${i}`}
                    className="flex items-center text-black md:text-sm text-xs font-albert font-normal text-left"
                  >
                    <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            <div
              className={`rounded-xl flex justify-center items-center px-2 py-3 ${
                current.highlight
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                  : ""
              }`}
              style={{ boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)" }}
            >
              <a href={current.buttonLink} target="_blank" rel="noopener noreferrer">
                <p
                  className={`md:text-lg text-base font-bold font-albert ${
                    current.highlight
                      ? "text-white"
                      : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
                  }`}
                >
                  {current.buttonText || "Get Started"}
                </p>
              </a>
            </div>

            <p className="text-left italic text-xs font-albert font-normal mt-5">
              * applicable taxes
            </p>
          </div>
        )}

        {/* Prev / Next */}
        {pricingPlans.length > 1 && (
          <div className="flex gap-3 w-full mt-4">
            <button onClick={prevCard} className="bg-purple-500 text-white px-2 py-2 rounded-full">
              {/* Left arrow */}
              <svg xmlns="http://www.w3.org/2000/svg" width="23" height="22" viewBox="0 0 23 22" fill="none">
                <path d="M3.68 10.74L9.75 4.67c.13-.13.31-.2.48-.2.18 0 .35.07.48.2.13.13.2.31.2.48 0 .18-.07.35-.2.48l-4.92 4.92h13.21c.18 0 .35.07.48.2.13.13.2.31.2.49 0 .18-.07.35-.2.48-.13.13-.3.2-.48.2H5.57l4.92 4.92c.13.13.2.31.2.49 0 .18-.07.35-.2.48-.13.13-.31.2-.48.2-.18 0-.35-.07-.48-.2l-6.07-6.07a.84.84 0 0 1-.2-.48c0-.18.07-.35.2-.48Z" fill="black"/>
              </svg>
            </button>
            <button onClick={nextCard} className="bg-purple-500 text-white px-2 py-2 rounded-full">
              {/* Right arrow */}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
                <path d="m18.79 12.05-6.07 6.07a.68.68 0 0 1-.48.2.68.68 0 0 1-.48-.2.68.68 0 0 1-.2-.48c0-.18.07-.35.2-.48l4.92-4.92H3.48a.68.68 0 0 1-.48-.2.68.68 0 0 1-.2-.48c0-.18.07-.35.2-.48.13-.13.3-.2.48-.2h13.21L11.57 5.98a.68.68 0 0 1-.2-.48c0-.18.07-.35.2-.48.13-.13.31-.2.48-.2.18 0 .35.07.48.2l6.06 6.07c.06.06.1.14.14.22.03.08.05.17.05.25 0 .09-.02.17-.05.25-.04.08-.08.16-.14.22Z" fill="black"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingMobile;
