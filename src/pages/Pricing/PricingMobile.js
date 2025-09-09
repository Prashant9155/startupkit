import React, { useState, useEffect } from "react";
import sanityClient from "../../sanityClient";
import tick from "../../assets/tick.png";

const PricingMobile = () => {
  const [pricingPlans, setPricingPlans] = useState([]);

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

  return (
    <div>
      {/* Mobile layout (stacked cards) */}
      <div className="md:hidden w-full space-y-6">
        {pricingPlans.map((plan) => {
          const displayedPrice =
            plan?.priceOutsideIndia || plan?.price || "";

          return (
            <div
              key={plan._id}
              className={`w-full border border-[#A275DA] rounded-lg p-7 flex flex-col text-center ${
                plan.highlight
                  ? "bg-[linear-gradient(0deg,rgba(105,39,210,0.20)_-80.68%,rgba(43,146,249,0.20)_100%)]"
                  : "bg-white"
              }`}
            >
              <h2 className="text-2xl text-gray-50 font-bold font-albert text-left mb-4">
                {plan.title}
              </h2>

              <p
                className={`text-xl font-bold font-albert text-left mb-4 ${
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
                      className={`flex items-center text-black md:text-sm text-xs font-albert font-normal text-left ${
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
                    : ""
                }`}
                style={{ boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25)" }}
              >
                <a
                  href="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <p
                    className={`md:text-lg text-base font-bold font-albert ${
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
                  plan.highlight ? "text-gray-50" : ""
                }`}
              >
                * applicable taxes
              </p>
            </div>
          );
        })}
      </div>

      {/* For desktop (unchanged layout, you can keep your existing Pricing component) */}
    </div>
  );
};

export default PricingMobile;
