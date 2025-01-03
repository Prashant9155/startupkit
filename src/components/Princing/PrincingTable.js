import React from "react";

const plans = [
  {
    badgeText: "Suitable for",
    title: "Basic",
    price: "3000 USD",
    description: "Basic Services",
    features: ["Getting started with on-the-go video messages"],
    buttonText: "Discuss your Project",
    highlight: false,
  },
  {
    badgeText: "Best for brands",
    title: "Pro",
    price: "5600 USD",
    description: "Everything in Basic, plus:",
    features: [
      "Best for brands with over 10K visitors/month and brands seeking enterprise-grade service levels",
    ],
    buttonText: "Discuss your Project",
    highlight: true,
  },
  {
    badgeText: "Power users",
    title: "Enterprise",
    price: "8000 USD",
    description: "Everything in Pro, plus:",
    features: [
      "Best for brands with 30K–100K visitors/month and video messaging Power users",
    ],
    buttonText: "Discuss your Project",
    highlight: false,
  },
];

const PricingTable = () => {
  return (
    <div className="mx-24 mt-24 mb-11 hidden md:flex">
      <div className="overflow-x-auto">
        {/* Grid container for the entire table */}
        <div
          className="grid grid-cols-[1fr,279px,279px,279px] gap-4"
          style={{ width: "calc(3 * 279px + 1fr)" }}
        >
          {/* First Column (Labels) */}
          <div className="py-4 px-6 font-medium text-center w-full">
            <div className=" hidden mt-8">Suitable For</div>
            <div className=" hidden mt-8">Suitable For</div>
            <div className="hidden mt-8">Suitable For</div>
            <div className="mt-8">Suitable For</div>
          </div>

          {/* Other Columns (Plans) */}
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${
                plan.title === "Pro"
                  ? "rounded-lg p-4 flex flex-col items-center"
                  : "py-4 px-6 text-center"
              }`}
              style={
                plan.title === "Pro"
                  ? {
                      background:
                        "linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%)",
                      width: "279px",
                    }
                  : { width: "279px" }
              }
            >
              {/* Title with Icon */}
              <div className="inline-flex items-center space-x-2 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="45"
                  height="45"
                  viewBox="0 0 45 45"
                  fill="none"
                >
                  <rect
                    x="0.749023"
                    y="0.588867"
                    width="43.5"
                    height="43.5"
                    rx="7.5"
                    fill="#ECEBFF"
                  />
                </svg>
                <span className="text-2xl font-bold">{plan.title}</span>
              </div>

              {/* Price */}
              <div className="text-lg font-bold mb-4">{plan.price}</div>

              {/* Button */}
              <div className="flex justify-center mt-4">
                <button
                  className={`px-4 py-2 rounded-lg font-medium ${
                    plan.highlight
                      ? "text-white"
                      : "bg-white text-purple-600 shadow-md"
                  }`}
                  style={
                    plan.highlight
                      ? {
                          background:
                            "linear-gradient(275deg, #A275DA 20.68%, #4141FA 100.98%)",
                          boxShadow:
                            "0px 4.5px 6px 0px var(--Miscellaneous-Floating-Tab---Text-Selected, #007AFF)",
                        }
                      : {}
                  }
                >
                  {plan.buttonText}
                </button>
              </div>

              {/* Description */}
              <div className="text-base text-center font-semibold mt-4">
                {plan.description}
              </div>

              {/* Features */}
              <div className="text-sm mt-4 text-center">
                {plan.features.map((feature, i) => (
                  <p key={i}>{feature}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingTable;
