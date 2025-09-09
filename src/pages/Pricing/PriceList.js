import React, { useState, useEffect } from "react";
import client from "../../sanityClient";
import tick from "../../assets/tick.png";
import PricingMobile from "./PricingMobile";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";
import SectionHeader from "../../utils/SectionHeader";

const PriceList = () => {
  const [pricingPlans, setPricingPlans] = useState([]);

  useEffect(() => {
    const fetchPricingPlans = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "pricingPlan"] | order(coalesce(order, _createdAt) asc){
            _id,
            id,
            title,
            priceIndia,
            priceOutsideIndia,
            price, // legacy fallback if old docs still use it
            description,
            features,
            buttonText,
            buttonLink,
            highlight
          }`
        );
        setPricingPlans(data || []);
      } catch (error) {
        console.error("Error fetching pricing plans:", error);
      }
    };

    fetchPricingPlans();
  }, []);

  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  if (!pricingPlans.length) return <p />;

  return (
    <div className="flex flex-col items-center md:px-6 md:py-4 mx-5 ">
      <SectionHeader
        badgeText="From zero to IPO"
        title={
          <>
            <span className="gr-text">
              Designed for every stage of your journey.
            </span>
            <br /> <span>Start today, no credit card required.</span>
          </>
        }
      />

      {/* Desktop Layout */}
      <div className="md:flex hidden justify-center gap-10 mx-10 w-full">
        {pricingPlans.map((plan, index) => {
          const displayedPrice = plan.priceOutsideIndia || plan.price || ""; // ✅ India first
          return (
            <div
              key={plan._id || index}
              className={`w-full border border-[#A275DA] rounded-lg p-6 flex flex-col text-center ${
                plan.highlight
                  ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
                  : "bg-white"
              }`}
              style={{ boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)" }}
            >
              <h2
                className={`text-2xl font-bold font-albert text-left mb-4 ${
                  plan.highlight ? "text-gray-50" : ""
                }`}
              >
                {plan.title}
              </h2>

              <p
                className={`text-lg font-bold font-albert text-left mb-4 ${
                  plan.highlight ? "text-gray-50" : ""
                }`}
              >
                {displayedPrice}
              </p>

              <p
                className={`font-albert font-light text-sm mb-7 text-left ${
                  plan.highlight ? "text-gray-50" : ""
                }`}
              >
                {plan.description}
              </p>

              {Array.isArray(plan.features) && (
                <ul className="mb-6 space-y-2">
                  {plan.features.map((feature, i) => (
                    <li
                      key={`${plan._id}-feat-${i}`}
                      className={`flex items-center text-black text-sm font-albert font-normal text-left ${
                        plan.highlight ? "text-gray-50" : ""
                      }`}
                    >
                      <img src={tick} alt="tick" className="w-4 h-4 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <div
                className={`rounded-xl flex justify-center items-center px-2 py-3 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                    : "text-gray-50"
                }`}
                style={{
                  boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)",
                }}
              >
                <a
                  // href="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
                  href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleScheduleClick}
                >
                  <p
                    className={`text-lg font-bold font-albert ${
                      plan.highlight
                        ? "text-white"
                        : "text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text"
                    }`}
                  >
                    {plan.buttonText || "Get Started"}
                  </p>
                </a>
              </div>

              <p
                className={`text-left italic text-xs font-albert font-normal mt-5 ${
                  plan.highlight ? "text-green-50" : ""
                }`}
              >
                * applicable taxes
              </p>
            </div>
          );
        })}
      </div>

      <PricingMobile />
    </div>
  );
};

export default PriceList;
