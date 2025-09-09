import React from "react";
import popularBadge from "./popular.png";

const TableHeader = ({ pricingPlans = [], highlightId = "pro" }) => {
  return (
    <thead>
      <tr>
        <th className="p-4 text-left text-white" style={{ width: "auto" }}>
          Tag
        </th>

        {pricingPlans.map((plan) => (
          <th
            key={plan.id}
            className={`p-4 border rounded-tr-2xl rounded-tl-2xl border-black border-b-0 text-center ${
              plan.isPopular ? "font-bold" : ""
            } ${plan.id === highlightId ? "bg-blue-100" : ""}`}
            style={{ width: "334px" }}
          >
            <div className="relative flex flex-col pl-[1rem] items-start justify-between">
              {/* Title with Icon */}
              <h3
                className={`text-2xl font-albert font-bold mb-3 flex items-center relative text-gray-50 
                  ${plan.id === highlightId ?"text-gray-900" :""
                }`}
              >
                <div className="flex justify-center">
                  {plan.icon ? (
                    <img
                      src={plan.icon}
                      alt={`${plan.name} icon`}
                      className="mr-4 w-8 h-8"
                    />
                  ) : (
                    <span className="mr-4 w-8 h-8 rounded bg-gray-200 inline-block" />
                  )}
                </div>
                {plan.name}
              </h3>

              {/* Pricing (India-only) with Popular Badge on highlighted column */}
              <p
                className={`text-2xl font-bold font-albert pl-[3rem] mb-10 flex items-center text-black ${plan.id === highlightId ?"text-gray-900" :"text-gray-50"}`}
              >
                {plan.priceOutsideIndia}
                <span className="text-lg ml-1">{plan.currencyOutsideIndia}</span>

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
