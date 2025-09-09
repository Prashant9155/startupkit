import React from "react";
import plus from "../../assets/plus.svg";

const PricingDesc = ({ pricingPlans, highlightId = "pro" }) => {
  return (
    <tr>
      <td className="w-40 p-4 text-white">Description</td>
      {pricingPlans?.map((plan) => (
        <td
          key={plan.id}
          className={`p-4 font-semibold font-albert text-lg text-left pl-[2rem] ${
            plan.id === highlightId ? "bg-blue-100" : ""
          }`}
          style={{
            color: plan.id === highlightId ? "#000" : "",
          }}
        >
          <div className={`flex items-center ${plan.id === highlightId ? "text-gray-900" :"text-gray-50"}` }>
            {plan.description}
            {(plan.id === "enterprise" || plan.id === "pro") && (
              <img src={plus} alt="Plus Icon" className=" w-12 h-12 " />
            )}
          </div>
        </td>
      ))}
    </tr>
  );
};

export default PricingDesc;
