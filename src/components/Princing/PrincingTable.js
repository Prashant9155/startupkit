import React from "react";

const plans = [
  {
    badgeText: "Suitable for",
    title: "Basic",
    price: "3000 USD",
    description: "Basic Services",
    introText: "Getting started with on-the-go video messages",
    techKit: {
      features: [
        "Web Based MVP",
        "CRM Landing Page",
        "Blogs",
        "App UI Mockups",
        "Custom UI/UX",
        "Deployment",
      ],
    },
    buttonText: "Discuss your Project",
    highlight: false,
  },
  {
    // badgeText: "Best for brands",
    title: "Pro",
    price: "5600 USD",
    description: "Everything in Basic, plus:",
    introText: "Getting started with on-the-go video messages",
    techKit: {
      features: [
        "Web Based MVP",
        "App Based MVP",
        "Scalability Features",
        "Reporting",
        "User Management",
        "Analytics",
      ],
    },
    buttonText: "Discuss your Project",
    highlight: true,
  },
  {
    badgeText: "Power users",
    title: "Enterprise",
    price: "8000 USD",
    description: "Everything in Pro, plus:",
    introText: "Getting started with on-the-go video messages",
    techKit: {
      features: [
        "Tailored Features",
        "Custom Integration",
        "Advance Architecture",
        "API Support",
        "Scalability for large user base",
        "API Support",
      ],
    },
    buttonText: "Discuss your Project",
    highlight: false,
  },
];

const PricingTable = () => {
  return (
    <div className="mx-36 mt-24 mb-11">
      {/* Pricing Table */}
      <div className=" hidden md:flex">
        <div
          className="grid grid-cols-[1fr,279px,279px,279px] gap-4"
          style={{ width: "calc(3 * 279px + 1fr)" }}
        >
          {/* First Column (Labels) */}
          <div className="py-4 px-6 font-medium text-center w-full">
            <div className="text-xl font-bold mb-4">
              {" "}
              {/* Empty for spacing */}{" "}
            </div>

            {/* "Suitable for" label added in first column */}
            {plans.map((plan, index) => (
              <div key={index} className="text-center font-medium">
                {plan.badgeText}
              </div>
            ))}
          </div>

          {/* Other Columns (Plans) */}
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${
                plan.highlight
                  ? "rounded-lg p-4 flex flex-col items-center"
                  : "py-4 px-6 text-center"
              }`}
              style={
                plan.highlight
                  ? {
                      background:
                        "linear-gradient(0deg, rgba(105, 39, 210, 0.20) -80.68%, rgba(43, 146, 249, 0.20) 100%)",
                      width: "279px",
                    }
                  : { width: "279px" }
              }
            >
              {/* Plan Title and Badge */}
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

              <div className="text-lg font-bold mb-4">{plan.price}</div>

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

              <div className="text-base text-center font-semibold mt-4">
                {plan.description}
              </div>
              <hr />
              <div className="text-sm mt-4 text-center">
                {/* Render introText */}
                {plan.introText && (
                  <div className="flex items-center py-3">
                    <div className="text-center w-full font-medium text-black">
                      {plan.introText}
                    </div>
                  </div>
                )}

                {/* Render features from techKit */}
                {plan.techKit.features.map((feature, i) => (
                  <div key={i} className="flex items-center py-3 gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="22"
                      viewBox="0 0 24 22"
                      fill="none"
                    >
                      <path
                        d="M21.1835 7.02546L9.93347 17.5255C9.83549 17.6172 9.71906 17.69 9.59086 17.7397C9.46266 17.7894 9.32521 17.815 9.1864 17.815C9.04759 17.815 8.91014 17.7894 8.78194 17.7397C8.65374 17.69 8.53731 17.6172 8.43933 17.5255L3.51745 12.9317C3.41935 12.8401 3.34153 12.7314 3.28843 12.6118C3.23534 12.4922 3.20801 12.3639 3.20801 12.2344C3.20801 12.1049 3.23534 11.9767 3.28843 11.8571C3.34153 11.7374 3.41935 11.6287 3.51745 11.5372C3.61556 11.4456 3.73203 11.373 3.86021 11.3234C3.9884 11.2739 4.12578 11.2484 4.26452 11.2484C4.40327 11.2484 4.54065 11.2739 4.66884 11.3234C4.79702 11.373 4.91349 11.4456 5.0116 11.5372L9.18728 15.4345L19.6911 5.63257C19.8892 5.44764 20.158 5.34375 20.4382 5.34375C20.7184 5.34375 20.9871 5.44764 21.1852 5.63257C21.3834 5.81749 21.4947 6.06831 21.4947 6.32983C21.4947 6.59136 21.3834 6.84217 21.1852 7.0271L21.1835 7.02546Z"
                        fill="#6927D2"
                      />
                    </svg>
                    <p>{feature}</p>
                  </div>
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
