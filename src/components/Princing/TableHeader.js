import React from "react";
import popularBadge from "./popular.png"

const TableHeader = ({ pricingPlans, highlightId = "pro" }) => {
  return (
    <thead>
      <tr>
        <th className="p-4 text-left text-white" style={{ width: "auto" }}>
          Tag
        </th>
        {pricingPlans?.map((plan) => (
          <th
            key={plan.id}
            className={`p-4 border rounded-tr-2xl rounded-tl-2xl border-white border-b-0 text-center ${
              plan.isPopular ? "font-bold" : ""
            } ${plan.id === highlightId ? "bg-blue-100" : ""}`}
            style={{ width: "334px" }}
          >
            <div className="relative flex flex-col pl-[1rem] items-start justify-between">
              {/* Title with Icon */}
              <h3
                className={`text-2xl font-albert font-bold mb-3 flex items-center relative ${
                  plan.id === highlightId ? "text-black" : "text-black"
                }`}
              >
                <div className="flex justify-center">
                  <img
                    src={plan.icon}
                    alt={`${plan.name} icon`}
                    className="mr-4 w-8 h-8"
                  />
                </div>

                {plan.name}

                {/* Right-side Image for Highlighted Column */}
                {/* {plan.id === highlightId && (
                  <img
                    src={popularBadge}
                    alt="Popular Badge"
                    className="ml-2 w-16 h-8" // Adjust size as needed
                  />
                )} */}
              </h3>

              {/* Pricing with Icon */}
              <p
                className={`text-2xl font-bold font-albert pl-[3rem] mb-10 flex items-center ${
                  plan.id === highlightId ? "text-black" : "text-black"
                }`}
              >
                {plan.price}
                <span className="text-lg ml-1">{plan.currency}</span>

                {/* Right-side Image for Pricing */}
                {plan.id === highlightId && (
                  <img
                    src={popularBadge}
                    alt="Popular Badge"
                    className="ml-2 w-20 h-auto absolute object-cover -right-[1rem] -top-4"
                  />
                )}
              </p>
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
